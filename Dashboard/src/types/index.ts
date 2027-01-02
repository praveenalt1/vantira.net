export type UserRole = 'admin' | 'engineer' | 'technician' | 'inspector' | 'viewer';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string;
  role: UserRole;
  company: string;
  department: string;
  jobTitle: string;
  phone: string;
  location: string;
  bio: string;
  provider: 'password' | 'google';
  createdAt: string;
  updatedAt: string;
}

export type AssetStatus = 'Operational' | 'Warning' | 'Under Maintenance' | 'Offline';
export type AssetCriticality = 'Critical' | 'High' | 'Medium' | 'Low';

export interface AssetRecord {
  id: string;
  code: string;
  name: string;
  category: string;
  location: string;
  productionLine: string;
  owner: string;
  manufacturer: string;
  model: string;
  serialNumber: string;
  status: AssetStatus;
  criticality: AssetCriticality;
  installDate: string;
  lastServiced: string;
  nextServiceDue: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
}

export type WorkOrderType = 'Preventive' | 'Corrective' | 'Predictive' | 'Calibration';
export type WorkOrderPriority = 'Critical' | 'High' | 'Medium' | 'Low';
export type WorkOrderStatus = 'Scheduled' | 'In Progress' | 'Completed' | 'Overdue';

export interface WorkOrderRecord {
  id: string;
  ticketNo: string;
  title: string;
  assetId: string;
  assetName: string;
  type: WorkOrderType;
  priority: WorkOrderPriority;
  status: WorkOrderStatus;
  assignedTo: string;
  dueDate: string;
  estimatedHours: number;
  description: string;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
}

export type InspectionCondition = 'Good' | 'Fair' | 'Attention Required' | 'Critical';
export type InspectionSeverity = 'Normal' | 'Low' | 'Medium' | 'High' | 'Critical';
export type InspectionStatus = 'Scheduled' | 'Passed' | 'Action Needed' | 'Completed';

export interface InspectionRecord {
  id: string;
  refNo: string;
  title: string;
  assetId: string;
  assetName: string;
  inspector: string;
  inspectionDate: string;
  measurementValue: string;
  severity: InspectionSeverity;
  condition: InspectionCondition;
  status: InspectionStatus;
  score: number;
  findings: string;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
}

export type FailureSeverity = 'Critical' | 'High' | 'Medium' | 'Low';
export type FailureStatus = 'Open' | 'Investigating' | 'Resolved';

export interface FailureRecord {
  id: string;
  incidentNo: string;
  title: string;
  assetId: string;
  assetName: string;
  failureMode: string;
  rootCause: string;
  severity: FailureSeverity;
  status: FailureStatus;
  downtimeHours: number;
  reportedDate: string;
  reportedBy: string;
  resolutionNotes: string;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
}

export type TeamMemberStatus = 'Active' | 'On Leave' | 'Inactive';

export interface TeamMemberRecord {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Maintenance Manager' | 'Reliability Engineer' | 'Plant Operator' | 'Inspector';
  department: string;
  site: string;
  phone: string;
  status: TeamMemberStatus;
  joinedDate: string;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
}

export interface ActivityLog {
  id: string;
  module: 'Assets' | 'Maintenance' | 'Inspections' | 'Failures' | 'Team' | 'Profile' | 'System';
  action: 'Created' | 'Updated' | 'Deleted' | 'Signed In' | 'Exported' | 'Seeded';
  summary: string;
  actor: string;
  timestamp: string;
}

export type SyncMode = 'cloud' | 'local';
