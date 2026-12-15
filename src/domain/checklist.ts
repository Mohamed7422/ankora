/**
 * Draft eligibility rules derived from Deliverable 2.
 * These rules are product hypotheses, NOT verified legal advice.
 */
export type Citizenship = 'EU' | 'NON_EU';
export type StudyKind = 'DEGREE' | 'EXCHANGE';
export type StayLength = 'SHORT' | 'LONG';

export type StudentProfile = {
  citizenship: Citizenship;
  studyKind: StudyKind;
  stayLength: StayLength;
  arrivalDate: string;
};

export type StepId = 'tax-code' | 'residence-permit' | 'presence-declaration';
export type ChecklistStep = { id: StepId; title: string; summary: string; recommended: false };

export function isValidIsoDate(input: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input)) return false;
  const date = new Date(input + 'T12:00:00Z');
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === input;
}

export function validateProfile(profile: Partial<StudentProfile>): string[] {
  const errors: string[] = [];
  if (!['EU', 'NON_EU'].includes(profile.citizenship ?? '')) errors.push('Select EU or non-EU citizenship.');
  if (!['DEGREE', 'EXCHANGE'].includes(profile.studyKind ?? '')) errors.push('Select degree or exchange study.');
  if (!['SHORT', 'LONG'].includes(profile.stayLength ?? '')) errors.push('Select your expected stay length.');
  if (!isValidIsoDate(profile.arrivalDate ?? '')) errors.push('Enter an arrival date as YYYY-MM-DD.');
  return errors;
}

export function buildChecklist(profile: StudentProfile): ChecklistStep[] {
  if (validateProfile(profile).length) throw new Error('Complete the student profile first.');
  const result: ChecklistStep[] = [
    { id: 'tax-code', title: 'Codice fiscale', summary: 'Italian tax identification code.', recommended: false },
  ];
  if (profile.citizenship === 'NON_EU') {
    result.push(profile.stayLength === 'LONG'
      ? { id: 'residence-permit', title: 'Residence permit', summary: 'Review the permit process that may apply to you.', recommended: false }
      : { id: 'presence-declaration', title: 'Declaration of presence', summary: 'Check whether a presence declaration applies to your visit.', recommended: false });
  }
  return result;
}
