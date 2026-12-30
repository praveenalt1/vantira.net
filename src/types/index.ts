export interface NavItem {
  id: string;
  label: string;
}

export interface StatItem {
  id: string;
  label: string;
  value: number;
  suffix: string;
  prefix?: string;
  note: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  highlights: string[];
  iconName:
    | 'Database'
    | 'ClipboardCheck'
    | 'CalendarClock'
    | 'Wrench'
    | 'AlertTriangle'
    | 'BarChart3'
    | 'ShieldCheck'
    | 'History';
  accent?: 'electric' | 'amber' | 'teal';
}

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
  outcome: string;
}

export interface UseCaseItem {
  id: string;
  industry: string;
  challenge: string;
  benefit: string | string[];
  metricsLabel: string;
}

export interface NvidiaCapability {
  id: string;
  name: string;
  role: string;
  description: string;
  badge: string;
}

export interface SecurityPillar {
  id: string;
  title: string;
  description: string;
  controls: string[];
}

export interface PricingTier {
  id: string;
  name: string;
  tagline: string;
  monthlyPrice: number | null;
  yearlyPrice: number | null;
  assetLimit: string;
  userLimit: string;
  recommended?: boolean;
  features: string[];
  ctaLabel: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  initials: string;
  accentColor: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  industry: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export type DemoTabId =
  | 'assets'
  | 'inspections'
  | 'calendar'
  | 'failures'
  | 'reports';

export interface DemoTab {
  id: DemoTabId;
  label: string;
  summary: string;
}
