import machinesData from './machines.json';

export interface MachineSpec {
  label: string;
  value: string;
}

export interface Machine {
  id: string;
  name: string;
  subtitle: string;
  category: 'impresoras' | 'cortadoras' | 'especiales';
  technology: string;
  speed: string;
  resolution: string;
  maxWidth: string;
  description: string;
  features: string[];
  specs: MachineSpec[];
  industries: string[];
  pdfUrl: string;
  webUrl?: string;
  videoUrl?: string;
  videoTeaserUrl?: string;
  badge?: string;
  image: string;
  gallery?: string[];
  status?: 'published' | 'draft';
}

export const MACHINES: Machine[] = machinesData as Machine[];
