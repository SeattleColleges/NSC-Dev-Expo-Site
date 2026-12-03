import Feather from '@expo/vector-icons/Feather';
import { Image, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import content from '../../../assets/nsc/site-content.json';
import { Action, Body, Section, Title } from '../../components/Academic';
import Footer from '../../components/Footer';
import Hero from '../../components/Hero';
import { colors, layout } from '../../components/programTheme';

const { about, home, student } = content;
const subjects = [
  ['monitor', 'Web development'], ['smartphone', 'Mobile development'],
  ['cloud', 'Cloud computing'], ['bar-chart-2', 'Data science'],
] as const;
const workshop = require('../../../assets/nsc/assets/nsc-project-workshop.png');

export default function HomePage() {
  const { width } = useWindowDimensions();
  const wide = width >= 760;
  return (
    <ScrollView style={styles.page}>
      <Hero />

      <View style={styles.strip}>
        <View style={[styles.stripContent, wide && styles.row]}>
          <Text style={styles.stripHeading}>Areas of study</Text>
          <View style={[styles.subjects, wide && styles.subjectsWide]}>
            {subjects.map(([icon, subject]) => (
              <View key={subject} style={[styles.subject, !wide && styles.subjectMobile]}>
                <Feather name={icon} size={19} color="#0C489B" aria-hidden />
                <Text style={styles.subjectName}>{subject}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      <Section>
        <View style={[styles.columns, wide && styles.row]}>
          <View style={[styles.introTitle, wide && styles.column]}>
            <Text style={styles.kicker}>Program overview</Text>
            <Title>{about.overview.heading}</Title>
          </View>
          <View style={[styles.description, wide && styles.column]}>
            <Body>{about.overview.description}</Body>
            <Action href="/about" label="See what you’ll study" variant="text" />
          </View>
        </View>
      </Section>

      <Section tone="light">
        <View style={[styles.feature, wide && styles.row]}>
          <View style={[styles.workshop, wide && styles.workshopWide]}>
            <Image source={workshop} style={styles.picture} resizeMode="cover" accessible
              accessibilityLabel="Illustrative scene of a team reviewing a mobile interface and paper wireframes." />
          </View>
          <View style={[styles.featureCopy, wide && styles.column]}>
            <Text style={styles.kicker}>The practicum</Text>
            <Title>{home.highlights[0].heading}</Title>
            <Body>Work with classmates and a client organization to turn a project brief into working software. Teams document requirements, use version control, and integrate changes in small stages.</Body>
            <Action href={content.sources.find(source => source.id === 'practicums')!.url}
              label="Explore the practicum" variant="text" />
          </View>
        </View>
      </Section>

      <Section>
        <View style={styles.showcaseHeading}>
          <Text style={styles.kicker}>Capstone projects</Text>
          <Title>Student work in practice</Title>
          <Body>{about.showcase.introduction}</Body>
        </View>
        <View style={[styles.projects, wide && styles.row]}>
          {about.showcase.items.map(project => (
            <View key={project.title} style={[styles.project, wide && styles.column]}>
              <Title level={3}>{project.title}</Title>
              <Body>{project.description}</Body>
              <Action href={project.href} label={`View ${project.title} in the showcase`} variant="text" />
            </View>
          ))}
        </View>
      </Section>

      <Section tone="blue">
        <View style={[styles.columns, wide && styles.row]}>
          <View style={[styles.description, wide && styles.column]}>
            <Title light>{student.hero.heading}</Title>
            <Body light>Explore advising, tutoring, accessibility services, and career support at North. For questions about the BAS or applying, start with the program contact guide.</Body>
          </View>
          <View style={styles.nextLinks}>
            <Action label="Find student resources" href="/student" variant="light" />
            <Action label="Contact the program" href="/contact" variant="light" />
          </View>
        </View>
      </Section>
      <Footer />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#FFFFFF' },
  row: { flexDirection: 'row', alignItems: 'center' },
  strip: { backgroundColor: '#F4F7F9', borderBottomWidth: 1, borderBottomColor: '#D6E0E7' },
  stripContent: { width: '100%', maxWidth: layout.width, alignSelf: 'center', paddingHorizontal: layout.gutter, paddingVertical: 20, gap: 18 },
  stripHeading: { color: '#183553', fontFamily: 'Inter', fontSize: 15, fontWeight: '700' },
  subjects: { flexDirection: 'row', flexWrap: 'wrap', rowGap: 13, columnGap: 8 },
  subjectsWide: { flex: 1, justifyContent: 'space-evenly' },
  subject: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  subjectMobile: { minWidth: '46%' },
  subjectName: { color: '#273C50', fontFamily: 'Inter', fontSize: 14, fontWeight: '500' },
  columns: { gap: 26, justifyContent: 'space-between' },
  column: { flex: 1, minWidth: 0 },
  introTitle: { gap: 10 },
  description: { gap: 14, alignItems: 'flex-start' },
  kicker: { color: colors.blue, fontFamily: 'Inter', fontSize: 12, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1.6 },
  feature: { gap: 28 },
  workshop: { width: '100%', aspectRatio: 1.65, overflow: 'hidden' },
  workshopWide: { width: '48%', aspectRatio: 1.56 },
  picture: { width: '100%', height: '100%' },
  featureCopy: { gap: 13, alignItems: 'flex-start' },
  showcaseHeading: { gap: 12, maxWidth: 750 },
  projects: { marginTop: 28, gap: 22, alignItems: 'stretch' },
  project: { gap: 10, borderTopWidth: 3, borderTopColor: colors.green, paddingTop: 16, alignItems: 'flex-start' },
  nextLinks: { gap: 10, flexDirection: 'row', flexWrap: 'wrap', flexShrink: 1 },
});
