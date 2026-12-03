import Feather from '@expo/vector-icons/Feather';
import { ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import content from '../../../assets/nsc/site-content.json';
import { Action, Body, Section, Title } from '../../components/Academic';
import Footer from '../../components/Footer';

const { contact, student } = content;
const generalAdvising = student.resources.find(resource => resource.title === 'Academic advising')!;
const pathways = [
  { ...contact.links[0], icon: 'book-open' },
  { ...contact.links[1], icon: 'message-circle' },
  { ...generalAdvising, icon: 'compass' },
  { ...contact.links[2], icon: 'file-text' },
] as const;

export default function ContactPage() {
  const wide = useWindowDimensions().width >= 760;
  return (
    <ScrollView style={styles.page}>
      <Section tone="light">
        <View style={styles.intro}>
          <Text style={styles.kicker}>CONTACT &amp; ADVISING</Text>
          <Title level={1}>{contact.hero.heading}</Title>
          <Body>{contact.hero.introduction}</Body>
        </View>
      </Section>
      <Section>
        <View style={[styles.layout, wide && styles.wide]}>
          <View style={[styles.directory, wide && styles.main]}>
            <Title level={2}>How can we help?</Title>
            {pathways.map(item => (
              <View key={item.title} style={styles.entry}>
                <View style={styles.icon}><Feather accessible={false} name={item.icon} size={21} color="#0C489B" /></View>
                <View style={styles.entryCopy}>
                  <Title level={3}>{item.title}</Title>
                  <Body>{item.description}</Body>
                  <Action label={item.linkLabel} href={item.href} variant="text" />
                </View>
              </View>
            ))}
          </View>
          <View style={[styles.campus, wide && styles.sidebar]}>
            <Feather accessible={false} name="map-pin" size={25} color="#0C489B" />
            <Title level={3}>Campus contact</Title>
            <Body>North Seattle College{'\n'}9600 College Way North{'\n'}Seattle, WA 98103</Body>
            <Action label="Call 206.934.3600" href="tel:+12069343600" variant="text" />
          </View>
        </View>
      </Section>
      <Footer />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#FFFFFF' },
  intro: { maxWidth: 730, borderLeftWidth: 5, borderColor: '#95CA59', paddingLeft: 19, gap: 15 },
  kicker: { fontFamily: 'Inter', fontWeight: '700', color: '#0C489B', letterSpacing: 1.5, fontSize: 13 },
  layout: { gap: 30 },
  wide: { flexDirection: 'row', alignItems: 'flex-start', gap: 50 },
  directory: { gap: 18 },
  main: { flex: 1 },
  entry: { flexDirection: 'row', alignItems: 'flex-start', borderTopWidth: 1, borderColor: '#C9D6DC', gap: 16, paddingTop: 21 },
  icon: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center', backgroundColor: '#EBF2FA' },
  entryCopy: { flex: 1, minWidth: 0, gap: 8, alignItems: 'flex-start' },
  campus: { backgroundColor: '#EFF5E9', borderTopWidth: 4, borderColor: '#95CA59', padding: 24, gap: 14, alignItems: 'flex-start' },
  sidebar: { width: '31%', maxWidth: 335 },
});
