export interface Insight {
  id: string;
  finding: string;
  reasoning: string;
  prescription: string;
  impact: string;
  type: 'bottleneck' | 'void' | 'revision';
  severity: 'high' | 'medium' | 'low';
}

export interface NavItem {
  id: string;
  label: string;
  icon: string;
  path: string;
}
