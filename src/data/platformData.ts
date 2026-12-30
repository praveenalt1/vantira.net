import {
  DemoTab,
  FeatureItem,
  NvidiaCapability,
  StatItem,
  UseCaseItem,
  WorkflowStep,
} from '../types';

export const STATS_DATA: StatItem[] = [
  {
    id: 'assets',
    label: 'Equipment Assets Tracked',
    value: 14800,
    suffix: '+',
    note: 'Illustrative benchmark',
  },
  {
    id: 'inspections',
    label: 'Inspection Records Logged',
    value: 92400,
    suffix: '+',
    note: 'Illustrative benchmark',
  },
  {
    id: 'overdue',
    label: 'Overdue Maintenance Reduced',
    value: 64,
    suffix: '%',
    note: 'Illustrative target',
  },
  {
    id: 'plants',
    label: 'Industrial Sites Supported',
    value: 185,
    suffix: '+',
    note: 'Illustrative benchmark',
  },
];

export const PROBLEM_POINTS = [
  'Centralized Equipment Records',
  'Smart Asset Tracking',
  'Equipment Condition Monitoring',
  'Predictive Maintenance Insights',
  'Asset Reliability Analysis',
];

export const SOLUTION_POINTS = [
  'Streamlined Maintenance Workflows',
  'Preventive Maintenance Scheduling',
  'Inspection Record Management',
  'Equipment Failure Tracking',
  'Data-Driven Decision Making',
];

export const FEATURES_DATA: FeatureItem[] = [
  {
    id: 'asset-management',
    title: 'Equipment & Asset Management',
    description:
      'Centralize equipment information, maintain asset records, and organize industrial resources through a structured management system.',
    highlights: ['Asset Registration', 'Equipment Records', 'Asset Organization'],
    iconName: 'Database',
    accent: 'electric',
  },
  {
    id: 'predictive-maintenance',
    title: 'Predictive Maintenance Intelligence',
    description:
      'Use equipment condition histories and maintenance data to identify potential issues and support proactive maintenance planning.',
    highlights: ['Failure Pattern Analysis', 'Condition-Based Insights', 'Maintenance Predictions'],
    iconName: 'ShieldCheck',
    accent: 'amber',
  },
  {
    id: 'inspection-management',
    title: 'Inspection Management',
    description:
      'Organize equipment inspections, document findings, and maintain accessible records of equipment conditions.',
    highlights: ['Inspection Scheduling', 'Condition Recording', 'Finding Documentation'],
    iconName: 'ClipboardCheck',
    accent: 'teal',
  },
  {
    id: 'preventive-maintenance',
    title: 'Preventive Maintenance Planning',
    description:
      'Coordinate planned maintenance activities and establish structured schedules to support consistent equipment care.',
    highlights: ['Maintenance Scheduling', 'Task Coordination', 'Service Tracking'],
    iconName: 'CalendarClock',
    accent: 'electric',
  },
  {
    id: 'failure-tracking',
    title: 'Equipment Failure Tracking',
    description:
      'Record equipment failures, monitor recurring issues, and maintain historical information for reliability analysis.',
    highlights: ['Failure Recording', 'Issue Monitoring', 'History Tracking'],
    iconName: 'AlertTriangle',
    accent: 'amber',
  },
  {
    id: 'condition-monitoring',
    title: 'Equipment Condition Monitoring',
    description:
      'Maintain visibility into equipment conditions through organized inspection records and condition history management.',
    highlights: ['Condition Tracking', 'Status Monitoring', 'Inspection History'],
    iconName: 'History',
    accent: 'teal',
  },
  {
    id: 'reliability-analytics',
    title: 'Asset Reliability Analytics',
    description:
      'Review equipment performance information and maintenance histories to understand reliability trends and identify improvement opportunities.',
    highlights: ['Reliability Reporting', 'Performance Insights', 'Trend Analysis'],
    iconName: 'Wrench',
    accent: 'teal',
  },
  {
    id: 'dashboards-reporting',
    title: 'Operational Dashboards & Reporting',
    description:
      'Access centralized dashboards and structured reports that provide visibility into equipment records and maintenance activities.',
    highlights: ['Dashboard Overview', 'Maintenance Reports', 'Operational Insights'],
    iconName: 'BarChart3',
    accent: 'electric',
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: '01',
    title: 'Register & Organize Assets',
    description:
      'Create centralized equipment records by adding asset details, specifications, and relevant information to establish a structured asset management system.',
    outcome: 'Unified equipment inventory',
  },
  {
    step: '02',
    title: 'Monitor & Inspect Equipment',
    description:
      'Maintain equipment condition records, organize inspections, and document findings to improve visibility into asset conditions and identify potential issues.',
    outcome: 'Consistent field records',
  },
  {
    step: '03',
    title: 'Plan & Manage Maintenance',
    description:
      'Organize preventive maintenance schedules, coordinate maintenance tasks, and track equipment failures to support proactive maintenance operations.',
    outcome: 'Zero missed PM cycles',
  },
  {
    step: '04',
    title: 'Analyze & Improve Performance',
    description:
      'Review equipment histories, maintenance reports, and reliability trends to gain actionable insights and support better operational decisions.',
    outcome: 'Data-backed reliability',
  },
];

export const DEMO_TABS: DemoTab[] = [
  {
    id: 'assets',
    label: 'Asset Registry',
    summary: 'Centralized equipment catalog with criticality, location, and current operational status.',
  },
  {
    id: 'inspections',
    label: 'Inspections',
    summary: 'Structured condition check logs with inspector sign-off and follow-up flags.',
  },
  {
    id: 'calendar',
    label: 'Maintenance Calendar',
    summary: 'Upcoming and overdue preventive maintenance tasks organized by week and priority.',
  },
  {
    id: 'failures',
    label: 'Failure Tracking',
    summary: 'Logged breakdown events with failure modes, root causes, and downtime hours.',
  },
  {
    id: 'reports',
    label: 'Reports',
    summary: 'Executive reliability summaries tracking PM compliance and recurring issue hotspots.',
  },
];

export const USE_CASES_DATA: UseCaseItem[] = [
  {
    id: 'manufacturing',
    industry: 'Manufacturing & Production Facilities',
    challenge:
      'Manufacturing facilities often manage multiple machines and production assets, making it difficult to track equipment conditions, coordinate inspections, and prevent unexpected disruptions.',
    benefit: [
      'Centralized production equipment records.',
      'Organized preventive maintenance schedules.',
      'Improved equipment condition visibility.',
      'Structured failure tracking and reporting.',
    ],
    metricsLabel: 'Line Availability Focus',
  },
  {
    id: 'industrial-machinery',
    industry: 'Industrial Machinery Management',
    challenge:
      'Industrial machinery requires regular inspections and maintenance. Disconnected equipment records can make it difficult to identify recurring issues and maintain consistent service histories.',
    benefit: [
      'Centralized machinery information.',
      'Accessible inspection histories.',
      'Organized maintenance activities.',
      'Better equipment reliability tracking.',
    ],
    metricsLabel: 'Equipment Reliability',
  },
  {
    id: 'energy-utility',
    industry: 'Energy & Utility Operations',
    challenge:
      'Energy and utility facilities depend on critical equipment that requires regular monitoring, inspection, and maintenance to support consistent operational performance.',
    benefit: [
      'Structured equipment condition records.',
      'Preventive maintenance coordination.',
      'Equipment failure documentation.',
      'Improved asset performance visibility.',
    ],
    metricsLabel: 'Asset Performance Visibility',
  },
  {
    id: 'logistics',
    industry: 'Logistics & Warehouse Operations',
    challenge:
      'Warehouses and logistics facilities rely on various operational assets and equipment. Poor maintenance coordination can affect equipment availability and daily workflows.',
    benefit: [
      'Organized warehouse asset records.',
      'Scheduled equipment inspections.',
      'Maintenance task tracking.',
      'Improved operational visibility.',
    ],
    metricsLabel: 'Operational Visibility',
  },
  {
    id: 'infrastructure',
    industry: 'Infrastructure & Facility Management',
    challenge:
      'Large facilities manage diverse equipment and infrastructure assets, making it challenging to maintain inspection records, coordinate servicing, and monitor equipment reliability.',
    benefit: [
      'Centralized facility asset management.',
      'Structured inspection documentation.',
      'Preventive maintenance planning.',
      'Consolidated maintenance reporting.',
    ],
    metricsLabel: 'Facility Asset Reliability',
  },
];

export const NVIDIA_CAPABILITIES: NvidiaCapability[] = [
  {
    id: 'metropolis',
    name: 'NVIDIA Metropolis',
    role: 'Industrial Vision Framework',
    description:
      'Proposed framework for connecting facility camera feeds to structured visual inspection workflows for safety and equipment anomaly detection.',
    badge: 'Proposed Vision Layer',
  },
  {
    id: 'deepstream',
    name: 'NVIDIA DeepStream',
    role: 'Streaming Analytics SDK',
    description:
      'Proposed multi-stream video processing pipeline designed to analyze visual inspection feeds at industrial sites with low overhead.',
    badge: 'Proposed Pipeline',
  },
  {
    id: 'tao',
    name: 'NVIDIA TAO Toolkit',
    role: 'Model Adaptation & Training',
    description:
      'Proposed toolkit for fine-tuning domain-specific visual inspection models on industrial equipment defects and gauge states.',
    badge: 'Proposed Model Training',
  },
  {
    id: 'triton',
    name: 'NVIDIA Triton Inference Server',
    role: 'Model Serving Engine',
    description:
      'Proposed standardized inference serving layer to run trained inspection models reliably and emit structured findings to Vantira.',
    badge: 'Proposed Inference',
  },
  {
    id: 'jetson',
    name: 'NVIDIA Jetson',
    role: 'Edge Computing Hardware',
    description:
      'Proposed ruggedized edge compute nodes deployed near plant machinery to process local visual checks before syncing summaries.',
    badge: 'Proposed Edge Node',
  },
];
