import { Image, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import content from '../../../assets/nsc/site-content.json';
import { Action, Body, Section, Title } from '../../components/Academic';
import Footer from '../../components/Footer';

const { student } = content;

export default function StudentPage() {
  const wide = useWindowDimensions().width >= 760;
  return (
    <ScrollView style={styles.page}>
      <Section tone="light">
        <View style={[styles.masthead, wide && styles.mastheadWide]}>
          <View style={[styles.copy, wide && styles.column]}>
            <Text style={styles.kicker}>STUDENT EXPERIENCE</Text>
            <Title level={1}>{student.hero.heading}</Title>
            <Body>{student.hero.introduction}</Body>
            <Action label="Open the student directory" href={student.directory.href} />
          </View>
          <View style={[styles.imageFrame, wide && styles.column]}>
            <Image source={require('../../../assets/nsc/assets/nsc-project-workshop.png')}
              accessibilityLabel="Illustrative scene of a team reviewing a mobile interface and paper wireframes"
              accessible resizeMode="cover" style={styles.image} />
          </View>
        </View>
      </Section>
      <Section>
        <View style={[styles.project, wide && styles.row]}>
          <View style={wide && styles.column}><Title level={2}>Learning through projects</Title></View>
          <View style={[styles.projectCopy, wide && styles.column]}>
            <Body>In the practicum, you work with teammates on a shared application. Together you clarify what a client needs, track changes in version control, and bring your contributions together in stages.</Body>
            <Action label="Learn about the practicum" href="/about" variant="text" />
          </View>
        </View>
      </Section>
      <Section tone="light">
        <Title level={2}>Student services</Title>
        <View style={[styles.resources, wide && styles.resourcesWide]}>
          {student.resources.map(resource => (
            <View key={resource.title} style={[styles.resource, wide && styles.resourceWide]}>
              <Title level={3}>{resource.title}</Title>
              <Body>{resource.description}</Body>
              <Action label={resource.linkLabel} href={resource.href} variant="text" />
            </View>
          ))}
        </View>
      </Section>
      <Section tone="blue">
        <View style={[styles.next, wide && styles.row]}>
          <View style={styles.nextCopy}>
            <Title level={2} light>{student.directory.heading}</Title>
            <Body light>{student.directory.description}</Body>
          </View>
          <Action label={student.directory.linkLabel} href={student.directory.href} variant="light" />
        </View>
      </Section>
      <Footer />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#FFFFFF' },
  masthead: { gap: 28 },
  mastheadWide: { flexDirection: 'row', alignItems: 'center', gap: 48 },
  copy: { gap: 17, alignItems: 'flex-start' },
  column: { flexGrow: 1, flexBasis: 0, minWidth: 0 },
  kicker: { fontFamily: 'Inter', fontSize: 13, letterSpacing: 1.5, color: '#0C489B', fontWeight: '700' },
  imageFrame: { aspectRatio: 4 / 3, borderBottomWidth: 6, borderColor: '#95CA59', overflow: 'hidden' },
  image: { ...StyleSheet.absoluteFillObject, width: '100%', height: '100%' },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: 44 },
  project: { gap: 20 },
  projectCopy: { gap: 12, alignItems: 'flex-start' },
  resources: { marginTop: 24, gap: 22 },
  resourcesWide: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 30 },
  resource: { gap: 8, paddingTop: 17, borderTopColor: '#AABAC5', borderTopWidth: 1, alignItems: 'flex-start' },
  resourceWide: { width: '47%' },
  next: { gap: 24, alignItems: 'flex-start' },
  nextCopy: { maxWidth: 610, flexShrink: 1, gap: 12 },
});
