import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import {
  SEED_ACTIVITIES,
  SEED_ASSETS,
  SEED_FAILURES,
  SEED_INSPECTIONS,
  SEED_TEAM,
  SEED_WORK_ORDERS,
} from '../lib/seedData';
import { generateId } from '../lib/utils';
import {
  ActivityLog,
  AssetRecord,
  FailureRecord,
  InspectionRecord,
  SyncMode,
  TeamMemberRecord,
  WorkOrderRecord,
} from '../types';
import { useAuth } from './AuthContext';

const STORAGE_KEYS = {
  assets: 'vantira_assets_v3',
  workOrders: 'vantira_work_orders_v3',
  inspections: 'vantira_inspections_v3',
  failures: 'vantira_failures_v3',
  team: 'vantira_team_v3',
  activities: 'vantira_activities_v3',
};

function loadLocal<T>(key: string, fallback: T[]): T[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      localStorage.setItem(key, JSON.stringify(fallback));
      return fallback;
    }
    const parsed = JSON.parse(raw) as T[];
    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem(key, JSON.stringify(fallback));
      return fallback;
    }
    return parsed;
  } catch {
    return fallback;
  }
}

function saveLocal<T>(key: string, items: T[]) {
  try {
    localStorage.setItem(key, JSON.stringify(items));
  } catch {
    // ignore quota issues
  }
}

type CreateInput<T> = Omit<T, 'id' | 'createdAt' | 'updatedAt' | 'createdBy'>;

interface DataContextValue {
  syncMode: SyncMode;
  loadingData: boolean;
  assets: AssetRecord[];
  workOrders: WorkOrderRecord[];
  inspections: InspectionRecord[];
  failures: FailureRecord[];
  team: TeamMemberRecord[];
  activities: ActivityLog[];

  addAsset: (data: CreateInput<AssetRecord>) => Promise<void>;
  updateAsset: (id: string, data: Partial<AssetRecord>) => Promise<void>;
  deleteAsset: (id: string) => Promise<void>;

  addWorkOrder: (data: CreateInput<WorkOrderRecord>) => Promise<void>;
  updateWorkOrder: (id: string, data: Partial<WorkOrderRecord>) => Promise<void>;
  deleteWorkOrder: (id: string) => Promise<void>;

  addInspection: (data: CreateInput<InspectionRecord>) => Promise<void>;
  updateInspection: (id: string, data: Partial<InspectionRecord>) => Promise<void>;
  deleteInspection: (id: string) => Promise<void>;

  addFailure: (data: CreateInput<FailureRecord>) => Promise<void>;
  updateFailure: (id: string, data: Partial<FailureRecord>) => Promise<void>;
  deleteFailure: (id: string) => Promise<void>;

  addTeamMember: (data: CreateInput<TeamMemberRecord>) => Promise<void>;
  updateTeamMember: (id: string, data: Partial<TeamMemberRecord>) => Promise<void>;
  deleteTeamMember: (id: string) => Promise<void>;

  logActivity: (
    module: ActivityLog['module'],
    action: ActivityLog['action'],
    summary: string
  ) => Promise<void>;
  seedSampleData: () => Promise<void>;
}

const DataContext = createContext<DataContextValue | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { profile, user } = useAuth();
  const actorName = profile?.displayName || user?.email || 'Admin';

  const [syncMode, setSyncMode] = useState<SyncMode>('local');
  const [loadingData, setLoadingData] = useState(true);

  const [assets, setAssets] = useState<AssetRecord[]>(() => loadLocal(STORAGE_KEYS.assets, SEED_ASSETS));
  const [workOrders, setWorkOrders] = useState<WorkOrderRecord[]>(() =>
    loadLocal(STORAGE_KEYS.workOrders, SEED_WORK_ORDERS)
  );
  const [inspections, setInspections] = useState<InspectionRecord[]>(() =>
    loadLocal(STORAGE_KEYS.inspections, SEED_INSPECTIONS)
  );
  const [failures, setFailures] = useState<FailureRecord[]>(() =>
    loadLocal(STORAGE_KEYS.failures, SEED_FAILURES)
  );
  const [team, setTeam] = useState<TeamMemberRecord[]>(() => loadLocal(STORAGE_KEYS.team, SEED_TEAM));
  const [activities, setActivities] = useState<ActivityLog[]>(() =>
    loadLocal(STORAGE_KEYS.activities, SEED_ACTIVITIES)
  );

  // Persist local copies whenever arrays change
  useEffect(() => saveLocal(STORAGE_KEYS.assets, assets), [assets]);
  useEffect(() => saveLocal(STORAGE_KEYS.workOrders, workOrders), [workOrders]);
  useEffect(() => saveLocal(STORAGE_KEYS.inspections, inspections), [inspections]);
  useEffect(() => saveLocal(STORAGE_KEYS.failures, failures), [failures]);
  useEffect(() => saveLocal(STORAGE_KEYS.team, team), [team]);
  useEffect(() => saveLocal(STORAGE_KEYS.activities, activities), [activities]);

  // Subscribe to Firestore real-time collections when user is authenticated
  useEffect(() => {
    if (!user) {
      setLoadingData(false);
      return;
    }

    let active = true;
    const unsubs: Array<() => void> = [];

    const subscribe = <T extends { id: string }>(
      colName: string,
      setter: React.Dispatch<React.SetStateAction<T[]>>,
      fallbackSeed: T[],
      storageKey: string,
      sortByCreated = true
    ) => {
      try {
        const unsub = onSnapshot(
          collection(db, colName),
          (snapshot) => {
            if (!active) return;
            setSyncMode('cloud');
            const items = snapshot.docs.map((d) => ({
              ...(d.data() as Omit<T, 'id'>),
              id: d.id,
            })) as T[];
            if (items.length === 0) {
              // Keep realistic Vantira dummy data active until cloud records exist
              setter((prev) => (prev.length > 0 ? prev : loadLocal(storageKey, fallbackSeed)));
              setLoadingData(false);
              return;
            }
            if (sortByCreated) {
              items.sort((a, b) => {
                const ta = String((a as Record<string, unknown>).updatedAt || (a as Record<string, unknown>).timestamp || '');
                const tb = String((b as Record<string, unknown>).updatedAt || (b as Record<string, unknown>).timestamp || '');
                return tb.localeCompare(ta);
              });
            }
            setter(items);
            setLoadingData(false);
          },
          () => {
            if (!active) return;
            // Seamlessly switch to local persistence mode if Firestore isn't open/enabled
            setSyncMode('local');
            setLoadingData(false);
          }
        );
        unsubs.push(unsub);
      } catch {
        setSyncMode('local');
        setLoadingData(false);
      }
    };

    subscribe<AssetRecord>('vantira_assets', setAssets, SEED_ASSETS, STORAGE_KEYS.assets);
    subscribe<WorkOrderRecord>('vantira_work_orders', setWorkOrders, SEED_WORK_ORDERS, STORAGE_KEYS.workOrders);
    subscribe<InspectionRecord>('vantira_inspections', setInspections, SEED_INSPECTIONS, STORAGE_KEYS.inspections);
    subscribe<FailureRecord>('vantira_failures', setFailures, SEED_FAILURES, STORAGE_KEYS.failures);
    subscribe<TeamMemberRecord>('vantira_team', setTeam, SEED_TEAM, STORAGE_KEYS.team);
    subscribe<ActivityLog>('vantira_activities', setActivities, SEED_ACTIVITIES, STORAGE_KEYS.activities);

    const timer = setTimeout(() => {
      if (active) setLoadingData(false);
    }, 1500);

    return () => {
      active = false;
      clearTimeout(timer);
      unsubs.forEach((u) => u());
    };
  }, [user]);

  const logActivity = useCallback(
    async (
      module: ActivityLog['module'],
      action: ActivityLog['action'],
      summary: string
    ) => {
      const entry: Omit<ActivityLog, 'id'> = {
        module,
        action,
        summary,
        actor: actorName,
        timestamp: new Date().toISOString(),
      };
      if (syncMode === 'cloud') {
        try {
          await addDoc(collection(db, 'vantira_activities'), entry);
          return;
        } catch {
          // fallback below
        }
      }
      setActivities((prev) => [{ id: generateId('act'), ...entry }, ...prev].slice(0, 60));
    },
    [actorName, syncMode]
  );

  // Generic CRUD helpers supporting Cloud Firestore + Local fallback seamlessly
  const createRecord = useCallback(
    async <T extends { id: string }>(
      colName: string,
      prefix: string,
      data: CreateInput<T>,
      setter: React.Dispatch<React.SetStateAction<T[]>>,
      module: ActivityLog['module'],
      summary: string
    ) => {
      const now = new Date().toISOString();
      const payload = {
        ...data,
        createdAt: now,
        updatedAt: now,
        createdBy: actorName,
      };
      if (syncMode === 'cloud') {
        try {
          await addDoc(collection(db, colName), payload);
          await logActivity(module, 'Created', summary);
          return;
        } catch {
          setSyncMode('local');
        }
      }
      const record = { id: generateId(prefix), ...payload } as unknown as T;
      setter((prev) => [record, ...prev]);
      await logActivity(module, 'Created', summary);
    },
    [actorName, logActivity, syncMode]
  );

  const editRecord = useCallback(
    async <T extends { id: string }>(
      colName: string,
      id: string,
      data: Partial<T>,
      setter: React.Dispatch<React.SetStateAction<T[]>>,
      module: ActivityLog['module'],
      summary: string
    ) => {
      const payload = {
        ...data,
        updatedAt: new Date().toISOString(),
      };
      if (syncMode === 'cloud') {
        try {
          await updateDoc(doc(db, colName, id), payload as Record<string, unknown>);
          await logActivity(module, 'Updated', summary);
          return;
        } catch {
          setSyncMode('local');
        }
      }
      setter((prev) => prev.map((item) => (item.id === id ? { ...item, ...payload } : item)));
      await logActivity(module, 'Updated', summary);
    },
    [logActivity, syncMode]
  );

  const removeRecord = useCallback(
    async <T extends { id: string }>(
      colName: string,
      id: string,
      setter: React.Dispatch<React.SetStateAction<T[]>>,
      module: ActivityLog['module'],
      summary: string
    ) => {
      if (syncMode === 'cloud') {
        try {
          await deleteDoc(doc(db, colName, id));
          await logActivity(module, 'Deleted', summary);
          return;
        } catch {
          setSyncMode('local');
        }
      }
      setter((prev) => prev.filter((item) => item.id !== id));
      await logActivity(module, 'Deleted', summary);
    },
    [logActivity, syncMode]
  );

  // Module-specific actions
  const addAsset = (data: CreateInput<AssetRecord>) =>
    createRecord('vantira_assets', 'asset', data, setAssets, 'Assets', `Added asset "${data.name}" (${data.code})`);
  const updateAsset = (id: string, data: Partial<AssetRecord>) =>
    editRecord('vantira_assets', id, data, setAssets, 'Assets', `Updated asset "${data.name || id}"`);
  const deleteAsset = (id: string) => {
    const target = assets.find((a) => a.id === id);
    return removeRecord('vantira_assets', id, setAssets, 'Assets', `Deleted asset "${target?.name || id}"`);
  };

  const addWorkOrder = (data: CreateInput<WorkOrderRecord>) =>
    createRecord(
      'vantira_work_orders',
      'wo',
      data,
      setWorkOrders,
      'Maintenance',
      `Created work order ${data.ticketNo}: ${data.title}`
    );
  const updateWorkOrder = (id: string, data: Partial<WorkOrderRecord>) => {
    const target = workOrders.find((w) => w.id === id);
    return editRecord(
      'vantira_work_orders',
      id,
      data,
      setWorkOrders,
      'Maintenance',
      `Updated work order ${data.ticketNo || target?.ticketNo || id}`
    );
  };
  const deleteWorkOrder = (id: string) => {
    const target = workOrders.find((w) => w.id === id);
    return removeRecord(
      'vantira_work_orders',
      id,
      setWorkOrders,
      'Maintenance',
      `Deleted work order ${target?.ticketNo || id}`
    );
  };

  const addInspection = (data: CreateInput<InspectionRecord>) =>
    createRecord(
      'vantira_inspections',
      'insp',
      data,
      setInspections,
      'Inspections',
      `Logged inspection ${data.refNo} for ${data.assetName}`
    );
  const updateInspection = (id: string, data: Partial<InspectionRecord>) => {
    const target = inspections.find((i) => i.id === id);
    return editRecord(
      'vantira_inspections',
      id,
      data,
      setInspections,
      'Inspections',
      `Updated inspection ${data.refNo || target?.refNo || id}`
    );
  };
  const deleteInspection = (id: string) => {
    const target = inspections.find((i) => i.id === id);
    return removeRecord(
      'vantira_inspections',
      id,
      setInspections,
      'Inspections',
      `Deleted inspection ${target?.refNo || id}`
    );
  };

  const addFailure = (data: CreateInput<FailureRecord>) =>
    createRecord(
      'vantira_failures',
      'fail',
      data,
      setFailures,
      'Failures',
      `Reported failure ${data.incidentNo}: ${data.title}`
    );
  const updateFailure = (id: string, data: Partial<FailureRecord>) => {
    const target = failures.find((f) => f.id === id);
    return editRecord(
      'vantira_failures',
      id,
      data,
      setFailures,
      'Failures',
      `Updated failure ${data.incidentNo || target?.incidentNo || id}`
    );
  };
  const deleteFailure = (id: string) => {
    const target = failures.find((f) => f.id === id);
    return removeRecord(
      'vantira_failures',
      id,
      setFailures,
      'Failures',
      `Deleted failure ${target?.incidentNo || id}`
    );
  };

  const addTeamMember = (data: CreateInput<TeamMemberRecord>) =>
    createRecord(
      'vantira_team',
      'team',
      data,
      setTeam,
      'Team',
      `Added team member "${data.name}" (${data.role})`
    );
  const updateTeamMember = (id: string, data: Partial<TeamMemberRecord>) => {
    const target = team.find((m) => m.id === id);
    return editRecord(
      'vantira_team',
      id,
      data,
      setTeam,
      'Team',
      `Updated team member "${data.name || target?.name || id}"`
    );
  };
  const deleteTeamMember = (id: string) => {
    const target = team.find((m) => m.id === id);
    return removeRecord(
      'vantira_team',
      id,
      setTeam,
      'Team',
      `Removed team member "${target?.name || id}"`
    );
  };

  const seedSampleData = useCallback(async () => {
    if (syncMode === 'cloud') {
      try {
        await Promise.all([
          ...SEED_ASSETS.map((a) => setDoc(doc(db, 'vantira_assets', a.id), a)),
          ...SEED_WORK_ORDERS.map((w) => setDoc(doc(db, 'vantira_work_orders', w.id), w)),
          ...SEED_INSPECTIONS.map((i) => setDoc(doc(db, 'vantira_inspections', i.id), i)),
          ...SEED_FAILURES.map((f) => setDoc(doc(db, 'vantira_failures', f.id), f)),
          ...SEED_TEAM.map((t) => setDoc(doc(db, 'vantira_team', t.id), t)),
        ]);
        await logActivity('System', 'Seeded', 'Loaded sample Vantira dataset to Firestore');
        return;
      } catch {
        setSyncMode('local');
      }
    }
    setAssets(SEED_ASSETS);
    setWorkOrders(SEED_WORK_ORDERS);
    setInspections(SEED_INSPECTIONS);
    setFailures(SEED_FAILURES);
    setTeam(SEED_TEAM);
    setActivities(SEED_ACTIVITIES);
    await logActivity('System', 'Seeded', 'Loaded sample Vantira dataset locally');
  }, [logActivity, syncMode]);

  return (
    <DataContext.Provider
      value={{
        syncMode,
        loadingData,
        assets,
        workOrders,
        inspections,
        failures,
        team,
        activities,
        addAsset,
        updateAsset,
        deleteAsset,
        addWorkOrder,
        updateWorkOrder,
        deleteWorkOrder,
        addInspection,
        updateInspection,
        deleteInspection,
        addFailure,
        updateFailure,
        deleteFailure,
        addTeamMember,
        updateTeamMember,
        deleteTeamMember,
        logActivity,
        seedSampleData,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
}
