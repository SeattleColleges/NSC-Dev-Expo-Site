import Feather from '@expo/vector-icons/Feather';
import { ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import content from '../../../assets/nsc/site-content.json';
import { Action, Body, Section, Title } from '../../components/Academic';
import Footer from '../../components/Footer';

const { about, sources } = content;
const curriculum = sources.find(source => source.id === 'curriculum')!;
const practicums = sources.find(source => source.id === 'practicums')!;
const subjects = ['monitor', 'smartphone', 'cloud', 'bar-chart-2'] as const;

export default function AboutPage() {
  const wide = useWindowDimensions().width >= 760;
  return (
    <ScrollView style={styles.page}>
      <Section tone="blue">
        <View style={[styles.group, wide && styles.row]}>
          <View style={styles.headline}>
            <Text style={styles.kicker}>ABOUT THE BAS</Text>
            <Title level={1} light>{about.overview.heading}</Title>
          </View>
          <View style={[styles.overview, wide && styles.introColumn]}>
            <Body light>{about.overview.description}</Body>
            <Action variant="light" label="View the official program overview" href={content.contact.links[0].href} />
          </View>
        </View>
      </Section>
      <Section>
        <View style={[styles.group, wide && styles.row]}>
          <View style={[styles.introduction, wide && styles.sidebar]}>
            <Title level={2}>What you’ll study</Title>
            <Body>Build a foundation across four areas of application development. Each area pairs technical study with practical project work.</Body>
            <Action label="View the official curriculum" href={curriculum.url} variant="text" />
          </View>
          <View style={[styles.subjects, wide && styles.mainColumn]}>
            {about.areas.map((area, index) => (
              <View key={area.title} style={styles.subjectRow}>
                <Feather accessible={false} name={subjects[index]} size={24} color="#0C489B" />
                <View style={styles.subjectCopy}>
                  <Title level={3}>{area.title}</Title>
                  <Body>{area.description}</Body>
                </View>
              </View>
            ))}
          </View>
        </View>
      </Section>
      <Section tone="light">
        <View style={[styles.group, wide && styles.row]}>
          <View style={[styles.feature, wide && styles.column]}>
            <Title level={2}>The practicum</Title>
            <Body>{about.practicum.description}</Body>
            <Action href={practicums.url} label="Explore practicum work" variant="text" />
          </View>
          <View style={[styles.feature, wide && styles.column]}>
            <Title level={2}>Internship or capstone</Title>
            <Body>{about.internshipCapstone.description}</Body>
            <Action href={about.internshipCapstone.href} label="Explore internships and capstones" variant="text" />
          </View>
        </View>
      </Section>
      <Footer />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#FFFFFF' },
  group: { gap: 32 },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: 54 },
  headline: { flexShrink: 1, maxWidth: 655, gap: 17 },
  kicker: { fontFamily: 'Inter', fontWeight: '700', fontSize: 13, letterSpacing: 1.5, color: '#D5F1AD' },
  overview: { gap: 20, justifyContent: 'center', alignItems: 'flex-start' },
  introColumn: { flex: 1, minWidth: 245, maxWidth: 414 },
  introduction: { gap: 15, alignItems: 'flex-start' },
  sidebar: { flex: 1, maxWidth: 350 },
  subjects: { borderBottomWidth: 1, borderColor: '#C9D6DC' },
  mainColumn: { flex: 1.8 },
  subjectRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 20, paddingVertical: 20, borderTopWidth: 1, borderColor: '#C9D6DC' },
  subjectCopy: { flex: 1, gap: 6 },
  feature: { borderTopWidth: 4, borderColor: '#95CA59', paddingTop: 20, gap: 14, alignItems: 'flex-start' },
  column: { flex: 1 },
});
