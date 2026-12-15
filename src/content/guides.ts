import type { StepId } from '../domain/checklist';

export type Guide = {
  id: StepId;
  title: string;
  description: string;
  where: string;
  documents: string;
  cost: string;
  sourceLabel: string;
  sourceUrl: string;
  verifiedAt: string | null;
  reviewStatus: 'DRAFT' | 'VERIFIED';
};

export const guides: Record<StepId, Guide> = {
  'tax-code': {
    id: 'tax-code',
    title: 'Codice fiscale',
    description: 'Learn about the Italian tax identification code and check the official requirements before visiting an office.',
    where: 'Check the Agenzia delle Entrate office locator for the correct location and opening hours.',
    documents: 'Document requirements need verification for your situation.',
    cost: 'Not verified.',
    sourceLabel: 'Agenzia delle Entrate',
    sourceUrl: 'https://www.agenziaentrate.gov.it/portale/',
    verifiedAt: null,
    reviewStatus: 'DRAFT',
  },
  'residence-permit': {
    id: 'residence-permit',
    title: 'Permesso di soggiorno',
    description: 'Residence procedures may depend on nationality, visa, and intended stay. Confirm applicable deadlines with official guidance.',
    where: 'Use official immigration or police guidance to identify the relevant office and process.',
    documents: 'Documents, costs and deadlines require official verification.',
    cost: 'Not verified.',
    sourceLabel: 'Polizia di Stato',
    sourceUrl: 'https://www.poliziadistato.it/',
    verifiedAt: null,
    reviewStatus: 'DRAFT',
  },
  'presence-declaration': {
    id: 'presence-declaration',
    title: 'Declaration of presence',
    description: 'A short visit does not always imply the same administrative requirement. Check your visa and entry circumstances.',
    where: 'Consult official entry and immigration guidance for the responsible office, if applicable.',
    documents: 'Documents and applicability require official verification.',
    cost: 'Not verified.',
    sourceLabel: 'Polizia di Stato',
    sourceUrl: 'https://www.poliziadistato.it/',
    verifiedAt: null,
    reviewStatus: 'DRAFT',
  },
};
