import {
  FaqItem,
  PricingTier,
  SecurityPillar,
  TeamMember,
  TestimonialItem,
} from '../types';

export const SECURITY_PILLARS: SecurityPillar[] = [
  {
    id: 'rbac',
    title: 'Role-Based Access Control',
    description:
      'Enforce least-privilege permissions across administrators, maintenance managers, reliability engineers, and plant operators.',
    controls: [
      'Granular module permissions (View, Create, Approve, Admin)',
      'Site and department-level visibility boundaries',
      'Controlled user provisioning and deactivation',
    ],
  },
  {
    id: 'structured-records',
    title: 'Structured Asset & Inspection Records',
    description:
      'Replace ad-hoc spreadsheets with validated data schemas for equipment metadata, condition checks, and failure classifications.',
    controls: [
      'Required fields for inspection sign-offs and failure codes',
      'Consistent taxonomy across multi-plant operations',
      'Versioned maintenance procedures and checklist templates',
    ],
  },
  {
    id: 'activity-history',
    title: 'Complete Activity History',
    description:
      'Every record creation, status transition, schedule adjustment, and work order closure is logged with user identity and timestamp.',
    controls: [
      'Chronological asset lifecycle timeline',
      'Traceable inspection-to-work-order linkage',
      'Clear accountability across shift handovers',
    ],
  },
  {
    id: 'audit-reporting',
    title: 'Audit-Friendly Operational Reporting',
    description:
      'Generate clean, verifiable summaries of preventive maintenance compliance, overdue items, and corrective actions for internal or regulatory reviews.',
    controls: [
      'Filterable date-range and site-level exports',
      'Historical PM completion evidence',
      'Failure root-cause documentation archive',
    ],
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'essential',
    name: 'Essential',
    tagline:
      'A simple starting point for organizing equipment records and essential maintenance activities.',
    monthlyPrice: 49,
    yearlyPrice: 49,
    assetLimit: 'Up to 250 registered assets',
    userLimit: 'Up to 15 team users',
    features: [
      'Centralized Asset Registration',
      'Equipment Information Management',
      'Basic Inspection Records',
      'Preventive Maintenance Scheduling',
      'Equipment Status Tracking',
      'Standard Maintenance Reports',
      'Basic Dashboard Access',
    ],
    ctaLabel: 'Start with Essential',
  },
  {
    id: 'professional',
    name: 'Professional',
    tagline:
      'Advanced maintenance management and equipment insights for growing industrial teams.',
    monthlyPrice: 129,
    yearlyPrice: 129,
    assetLimit: 'Up to 1,500 registered assets',
    userLimit: 'Up to 60 team users',
    recommended: true,
    features: [
      'Everything in Essential',
      'Advanced Inspection Management',
      'Equipment Failure Tracking',
      'Condition History Monitoring',
      'Reliability Trend Analysis',
      'Advanced Maintenance Reports',
      'Multi-User Team Access',
      'Performance Dashboards',
    ],
    ctaLabel: 'Choose Professional',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    tagline:
      'Tailored asset intelligence and maintenance management capabilities for complex industrial operations.',
    monthlyPrice: null,
    yearlyPrice: null,
    assetLimit: 'Unlimited registered assets',
    userLimit: 'Unlimited users & sites',
    features: [
      'Everything in Professional',
      'Custom Asset Management Workflows',
      'Advanced Reliability Analytics',
      'Predictive Maintenance Insights',
      'Custom Reporting Solutions',
      'Enterprise User Management',
      'Dedicated Implementation Support',
      'Customized Platform Configuration',
    ],
    ctaLabel: 'Contact Sales',
  },
];

export const COMPANY_INFO = {
  brandName: 'Vantira',
  founder: 'Tharunika Sivapalan',
  foundedDate: '19 September 2023',
  website: 'https://vantira.net',
  email: 'hello@vantira.net',
  slEntity: 'Vantira Technologies (Private) Limited',
  slAddress: 'Level 12, One Galle Face Tower, 1A Centre Road, Colombo 00200, Sri Lanka',
  slPhone: '+94 77 608 3621',
  usaEntity: 'Vantira Technologies, Inc.',
  usaAddress: '595 Pacific Ave, 4th Floor, San Francisco, CA 94133, USA',
  usaPhone: '+1 415-684-7471',
};

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'tharunika-sivapalan',
    name: 'Tharunika Sivapalan',
    role: 'Founder & Chief Executive Officer',
    bio: 'Founded Vantira on 19 September 2023 to give industrial operations teams structured equipment visibility, inspection discipline, and audit-ready reliability.',
    initials: 'TS',
    accentColor: 'from-limevolt-400 to-limevolt-500',
  },
  {
    id: 'elena-rostova',
    name: 'Elena Rostova',
    role: 'Co-Founder & VP of Engineering',
    bio: 'Enterprise systems architect focused on resilient PHP/Laravel + SQL industrial platforms, data integrity, and role-based governance.',
    initials: 'ER',
    accentColor: 'from-tealaccent-400 to-electric-400',
  },
  {
    id: 'david-okafor',
    name: 'David Okafor',
    role: 'Head of Reliability Solutions',
    bio: 'Certified Maintenance & Reliability Professional (CMRP) helping industrial teams structure PM programs and failure taxonomies.',
    initials: 'DO',
    accentColor: 'from-amberaccent-500 to-electric-400',
  },
  {
    id: 'sarah-chen',
    name: 'Sarah Chen',
    role: 'Lead Product Designer',
    bio: 'Specializes in high-clarity operational interfaces built for maintenance managers, reliability engineers, and plant floor teams.',
    initials: 'SC',
    accentColor: 'from-limevolt-400 to-limevolt-600',
  },
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'Having equipment information and maintenance records organized in one place makes our daily work much easier. Vantira offers a structured approach to managing our maintenance activities.',
    name: 'Michael Anderson',
    role: 'Maintenance Manager',
    company: 'Industrial Manufacturing Operations',
    industry: 'Manufacturing',
  },
  {
    id: 't2',
    quote:
      'Vantira provides a convenient way to review equipment conditions, maintain inspection histories, and track recurring issues. It helps us approach equipment reliability more systematically.',
    name: 'Sophia Williams',
    role: 'Reliability Engineer',
    company: 'Energy & Utility Operations',
    industry: 'Energy & Utilities',
  },
  {
    id: 't3',
    quote:
      'The platform brings better visibility to our equipment records and maintenance schedules. Having these details organized helps our team coordinate activities more effectively.',
    name: 'Daniel Roberts',
    role: 'Industrial Operations Manager',
    company: 'Process & Production Facilities',
    industry: 'Industrial Operations',
  },
  {
    id: 't4',
    quote:
      'Managing inspection records and preventive maintenance activities is easier with a centralized platform. Vantira offers useful tools for keeping our equipment information organized.',
    name: 'Olivia Thompson',
    role: 'Plant Operations Supervisor',
    company: 'Logistics & Facility Operations',
    industry: 'Plant Operations',
  },
  {
    id: 't5',
    quote:
      'Vantira provides a practical way to manage asset information, review maintenance histories, and access operational reports. It supports a more organized approach to asset management.',
    name: 'James Mitchell',
    role: 'Asset Management Specialist',
    company: 'Multi-Site Infrastructure Operations',
    industry: 'Asset Management',
  },
];

export const FAQ_DATA: FaqItem[] = [
  {
    id: 'manage-equipment',
    question: 'How can Vantira help me manage industrial equipment more effectively?',
    answer:
      'Vantira provides a centralized platform to register equipment, organize asset information, maintain inspection records, and track maintenance activities, helping teams manage their assets more efficiently.',
  },
  {
    id: 'monitor-conditions',
    question: 'Can I monitor equipment conditions using Vantira?',
    answer:
      'Yes. Vantira allows you to maintain equipment condition records, document inspection findings, and review condition histories to improve visibility into equipment status.',
  },
  {
    id: 'predictive-maintenance',
    question: 'How does Vantira support predictive maintenance?',
    answer:
      'Vantira organizes equipment condition histories, inspection findings, and maintenance records to help identify potential issues and support more proactive maintenance planning.',
  },
  {
    id: 'preventive-maintenance',
    question: 'Can I schedule and manage preventive maintenance activities?',
    answer:
      'Yes. You can organize preventive maintenance schedules, coordinate maintenance tasks, and maintain service records to support consistent equipment maintenance.',
  },
  {
    id: 'failure-tracking',
    question: 'Does Vantira help track recurring equipment failures?',
    answer:
      'Yes. Vantira supports structured failure documentation and historical tracking, helping maintenance teams review recurring issues and understand equipment reliability trends.',
  },
  {
    id: 'maintenance-reports',
    question: 'Can I generate equipment maintenance reports?',
    answer:
      'Yes. Vantira provides reporting and dashboard capabilities that help teams review asset information, maintenance activities, equipment histories, and operational trends.',
  },
  {
    id: 'who-can-benefit',
    question: 'Who can benefit from using Vantira?',
    answer:
      'Vantira is designed for maintenance managers, reliability engineers, plant operators, asset management specialists, and industrial operations teams that need better equipment and maintenance visibility.',
  },
  {
    id: 'organization-growth',
    question: 'Can Vantira support my organization as it grows?',
    answer:
      'Yes. Vantira offers subscription-based plans designed around asset volumes, user requirements, and reporting needs, allowing organizations to choose solutions that align with their operational growth.',
  },
];
