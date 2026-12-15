import React, { useMemo, useState } from 'react';
import { Linking, ScrollView, StyleSheet, Text, TextInput, Pressable, View } from 'react-native';
import { buildChecklist, validateProfile, type Citizenship, type StudyKind, type StayLength, type StudentProfile, type StepId } from './src/domain/checklist';
import { guides } from './src/content/guides';

const theme = { ink: '#17354A', muted: '#627786', teal: '#137D73', background: '#F5F8F7', white: '#FFFFFF', border: '#D8E5E2', warning: '#805B1E' };
type ProfileDraft = Partial<StudentProfile>;
const options = {
  citizenship: [{ label: 'EU citizen', value: 'EU' }, { label: 'Non-EU citizen', value: 'NON_EU' }],
  studyKind: [{ label: 'Degree student', value: 'DEGREE' }, { label: 'Exchange student', value: 'EXCHANGE' }],
  stayLength: [{ label: '90 days or less', value: 'SHORT' }, { label: 'More than 90 days', value: 'LONG' }],
};

function Choice({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) {
  return <Pressable onPress={onPress} accessibilityRole="button" accessibilityState={{ selected }} style={[styles.choice, selected && styles.choiceSelected]}>
    <Text style={[styles.choiceText, selected && styles.choiceTextSelected]}>{label}</Text>
  </Pressable>;
}

export default function App() {
  const [draft, setDraft] = useState<ProfileDraft>({ arrivalDate: '' });
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [selectedGuide, setSelectedGuide] = useState<StepId | null>(null);
  const [attempted, setAttempted] = useState(false);
  const errors = validateProfile(draft);
  const steps = useMemo(() => profile ? buildChecklist(profile) : [], [profile]);
  const guide = selectedGuide ? guides[selectedGuide] : null;

  function save() {
    setAttempted(true);
    if (errors.length > 0) return;
    setProfile(draft as StudentProfile);
    setSelectedGuide(null);
    setAttempted(false);
  }
  function edit() {
    setSelectedGuide(null);
    setProfile(null);
  }
  async function openSource(url: string) {
    try { await Linking.openURL(url); } catch { /* User can still copy the source from a browser. */ }
  }

  return <View style={styles.page}>
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <View style={styles.topbar}>
        <Text style={styles.brand}>ankora.</Text>
        <Text style={styles.caption}>unibz student arrival guide</Text>
      </View>
      <View style={styles.hero}>
        <Text style={styles.eyebrow}>YOUR FIRST STEPS IN BOLZANO</Text>
        <Text style={styles.heading}>A clearer start, one step at a time.</Text>
        <Text style={styles.heroCopy}>A practical checklist prototype for international students. Official guidance is linked in every step.</Text>
      </View>

      {!profile ? <View style={styles.card}>
        <Text style={styles.sectionTitle}>Tell us about your arrival</Text>
        <Text style={styles.helper}>Four questions personalize your first checklist. No account or passport details needed.</Text>
        <Text style={styles.label}>1. Citizenship</Text>
        <View style={styles.choiceRow}>{options.citizenship.map(o => <Choice key={o.value} label={o.label} selected={draft.citizenship === o.value} onPress={() => setDraft(p => ({ ...p, citizenship: o.value as Citizenship }))} />)}</View>
        <Text style={styles.label}>2. Study programme</Text>
        <View style={styles.choiceRow}>{options.studyKind.map(o => <Choice key={o.value} label={o.label} selected={draft.studyKind === o.value} onPress={() => setDraft(p => ({ ...p, studyKind: o.value as StudyKind }))} />)}</View>
        <Text style={styles.label}>3. Planned duration of stay</Text>
        <View style={styles.choiceRow}>{options.stayLength.map(o => <Choice key={o.value} label={o.label} selected={draft.stayLength === o.value} onPress={() => setDraft(p => ({ ...p, stayLength: o.value as StayLength }))} />)}</View>
        <Text style={styles.label}>4. Arrival date</Text>
        <TextInput accessible accessibilityLabel="Arrival date" style={styles.input} placeholder="YYYY-MM-DD" placeholderTextColor="#6D7F8B" value={draft.arrivalDate ?? ''} onChangeText={arrivalDate => setDraft(p => ({ ...p, arrivalDate }))} autoCapitalize="none" maxLength={10} />
        {attempted && errors.length > 0 && <View accessibilityRole="alert" style={styles.error}><Text style={styles.errorText}>{errors.join('\n')}</Text></View>}
        <Pressable onPress={save} accessibilityRole="button" style={styles.primaryButton}><Text style={styles.primaryText}>Create my checklist</Text></Pressable>
      </View> : guide ? <View style={styles.card}>
        <Pressable accessibilityRole="button" onPress={() => setSelectedGuide(null)}><Text style={styles.back}>Back to checklist</Text></Pressable>
        <Text style={styles.sectionTitle}>{guide.title}</Text>
        <Text style={styles.draftTag}>Draft guide: requires official verification</Text>
        <Text style={styles.body}>{guide.description}</Text>
        <Text style={styles.label}>Where to go</Text><Text style={styles.body}>{guide.where}</Text>
        <Text style={styles.label}>Documents</Text><Text style={styles.body}>{guide.documents}</Text>
        <Text style={styles.label}>Cost</Text><Text style={styles.body}>{guide.cost}</Text>
        <Text style={styles.label}>Source and verification</Text>
        <Text style={styles.body}>Source: {guide.sourceLabel}. Last verified: pending.</Text>
        <Pressable accessibilityRole="link" onPress={() => openSource(guide.sourceUrl)}><Text style={styles.link}>Open official website</Text></Pressable>
        <Text style={styles.legal}>Guidance only, not legal advice. Verify current requirements, eligibility, fees and opening hours with the relevant office.</Text>
      </View> : <View style={styles.card}>
        <View style={styles.inlineHeading}>
          <View style={{ flex: 1 }}><Text style={styles.sectionTitle}>Your first checklist</Text><Text style={styles.helper}>Based on the answers you provided.</Text></View>
          <Pressable accessibilityRole="button" onPress={edit}><Text style={styles.link}>Edit profile</Text></Pressable>
        </View>
        <Text style={styles.draftTag}>Prototype rules pending official review</Text>
        {steps.map((step, index) => <Pressable key={step.id} onPress={() => setSelectedGuide(step.id)} accessibilityRole="button" style={styles.step}>
          <View style={styles.numberBubble}><Text style={styles.numberText}>{index + 1}</Text></View>
          <View style={{ flex: 1 }}><Text style={styles.stepTitle}>{step.title}</Text><Text style={styles.helper}>{step.summary}</Text><Text style={styles.link}>View guide</Text></View>
        </Pressable>)}
        <Text style={styles.legal}>Checklist rules are a prototype of the team's Product Backlog, not definitive eligibility guidance. Other arrival procedures will be added later.</Text>
      </View>}
      <Text style={styles.footer}>Ankora prototype | International student onboarding | Not legal advice</Text>
    </ScrollView>
  </View>;
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: theme.background },
  container: { width: '100%', maxWidth: 880, alignSelf: 'center', paddingHorizontal: 20, paddingTop: 28, paddingBottom: 60 },
  topbar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', marginBottom: 34, gap: 8 },
  brand: { fontSize: 28, fontWeight: '800', letterSpacing: -1, color: theme.teal },
  caption: { fontSize: 12, color: theme.muted },
  hero: { marginBottom: 24 },
  eyebrow: { color: theme.teal, fontWeight: '800', fontSize: 11, letterSpacing: 1.3, marginBottom: 12 },
  heading: { color: theme.ink, fontWeight: '800', fontSize: 33, lineHeight: 40, maxWidth: 550, marginBottom: 14 },
  heroCopy: { color: theme.muted, fontSize: 15, lineHeight: 23, maxWidth: 620 },
  card: { backgroundColor: theme.white, padding: 22, borderRadius: 16, borderWidth: 1, borderColor: theme.border },
  sectionTitle: { fontSize: 23, fontWeight: '800', color: theme.ink, marginBottom: 6 },
  helper: { fontSize: 13, lineHeight: 20, color: theme.muted, marginBottom: 10 },
  label: { color: theme.ink, fontWeight: '700', fontSize: 14, marginTop: 17, marginBottom: 10 },
  choiceRow: { flexDirection: 'row', gap: 9, flexWrap: 'wrap' },
  choice: { paddingVertical: 11, paddingHorizontal: 16, borderWidth: 1, borderColor: theme.border, borderRadius: 9, backgroundColor: '#FAFCFC' },
  choiceSelected: { backgroundColor: '#E1F4EE', borderColor: theme.teal },
  choiceText: { color: theme.ink, fontSize: 13, fontWeight: '600' },
  choiceTextSelected: { color: theme.teal },
  input: { borderWidth: 1, borderColor: theme.border, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 9, fontSize: 15, color: theme.ink, backgroundColor: theme.white },
  primaryButton: { backgroundColor: theme.teal, borderRadius: 10, paddingVertical: 15, paddingHorizontal: 16, alignItems: 'center', marginTop: 22 },
  primaryText: { color: theme.white, fontWeight: '700', fontSize: 15 },
  error: { borderRadius: 8, padding: 12, marginTop: 12, backgroundColor: '#FFF1EF' },
  errorText: { color: '#A03028', lineHeight: 20, fontSize: 13 },
  inlineHeading: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  draftTag: { backgroundColor: '#FFF4D9', color: theme.warning, overflow: 'hidden', borderRadius: 7, alignSelf: 'flex-start', fontSize: 12, fontWeight: '700', paddingVertical: 7, paddingHorizontal: 10, marginTop: 12, marginBottom: 10 },
  step: { flexDirection: 'row', alignItems: 'flex-start', gap: 14, paddingVertical: 18, borderBottomWidth: 1, borderBottomColor: theme.border },
  numberBubble: { width: 30, height: 30, borderRadius: 15, backgroundColor: '#E5F4F0', alignItems: 'center', justifyContent: 'center' },
  numberText: { color: theme.teal, fontWeight: '800' },
  stepTitle: { fontWeight: '700', color: theme.ink, fontSize: 17, marginBottom: 5 },
  body: { color: theme.muted, fontSize: 14, lineHeight: 22, marginBottom: 6 },
  link: { fontSize: 13, color: theme.teal, fontWeight: '700', marginTop: 8 },
  back: { fontSize: 14, color: theme.teal, fontWeight: '700', marginBottom: 22 },
  legal: { fontSize: 12, lineHeight: 19, marginTop: 22, paddingTop: 16, borderTopColor: theme.border, borderTopWidth: 1, color: theme.muted },
  footer: { marginTop: 28, color: theme.muted, fontSize: 11, textAlign: 'center' },
});
