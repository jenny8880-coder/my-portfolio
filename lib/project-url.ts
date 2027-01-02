// Where each project card leads
const PROJECT_URLS: Record<string, string> = {
  kemtai: '/work/kemtai',
  philips: '/work/medical',
  'adaptive-portfolio': '/work/adaptive-portfolio',
  'selected-work': '/work/selected-work',
};

export const projectUrl = (id: string) => PROJECT_URLS[id] ?? '#';
export const ABOUT_URL = '/work/adaptive-portfolio#designer-section';

export const scrollToId = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
