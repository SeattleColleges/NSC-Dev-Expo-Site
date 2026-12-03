import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Link } from 'expo-router';
import Hero from '../../components/Hero';
import Footer from '../../components/Footer';
import { colors, layout, type } from '../../components/programTheme';

const pathways = [
  { href: '/about', title: 'The program', icon: 'layers',
    description: 'Get an introduction to studying application development at North Seattle College.' },
  { href: '/student', title: 'Our students', icon: 'users',
    description: 'Meet the people learning to design and build applications at North Seattle.' },
  { href: '/contact', title: 'Get in touch', icon: 'message-circle',
    description: 'Have a question about the program? Connect with North Seattle College.' },
] as const;

function Pathway({ item, wide }: { item: typeof pathways[number]; wide: boolean }) {
  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState(false);
  return (
    <Link href={item.href} asChild>
      <Pressable accessibilityRole="link" accessibilityLabel={item.title}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        onHoverIn={() => setHovered(true)} onHoverOut={() => setHovered(false)}
        style={StyleSheet.flatten([styles.card, wide && styles.wideCard, (focused || hovered) && styles.activeCard])}>
        <View style={styles.cardTop}>
          <View style={styles.icon}><Feather name={item.icon} size={23} color={colors.teal} /></View>
          <Feather name="arrow-up-right" size={19} color={colors.teal} />
        </View>
        <Text style={styles.cardTitle}>{item.title}</Text>
        <Text style={styles.cardBody}>{item.description}</Text>
      </Pressable>
    </Link>
  );
}

export default function HomePage() {
  const { width } = useWindowDimensions();
  const wide = width >= 760;
  return (
    <ScrollView style={styles.page}>
      <Hero />
      <View style={[styles.section, { paddingVertical: wide ? 58 : 36 }]}>
        <View style={[styles.intro, wide && styles.row]}>
          <Text role="heading" aria-level={2} style={[styles.heading, wide && styles.wideHeading]}>
            Inside the program
          </Text>
          <Text style={[styles.summary, wide && { maxWidth: '49%' }]}>
            North Seattle’s Bachelor of Applied Science in Application Development combines coursework with hands-on learning in the practicum.
          </Text>
        </View>
        <View style={[styles.cards, wide && styles.row]}>
          {pathways.map(item => <Pathway key={item.href} item={item} wide={wide} />)}
        </View>
      </View>
      <Footer />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.white },
  section: { width: '100%', maxWidth: layout.width, alignSelf: 'center', paddingHorizontal: layout.gutter },
  intro: { gap: 12, justifyContent: 'space-between', marginBottom: 26 },
  row: { flexDirection: 'row' },
  heading: { fontFamily: type.family, fontWeight: '700', fontSize: 31, lineHeight: 38, letterSpacing: -1.3, color: colors.ink },
  wideHeading: { flex: 1, fontSize: 38, lineHeight: 45 },
  summary: { flexShrink: 1, fontFamily: type.family, fontSize: type.body, lineHeight: type.bodyLine, color: colors.muted },
  cards: { gap: 16 },
  wideCard: { flex: 1, minWidth: 0 },
  card: { padding: 22, borderWidth: 1, borderColor: colors.line, borderRadius: layout.radius, backgroundColor: colors.white },
  activeCard: { borderColor: colors.teal, backgroundColor: colors.tint },
  cardTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 },
  icon: { width: 44, height: 44, borderRadius: 10, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.tint },
  cardTitle: { fontFamily: type.family, fontWeight: '700', color: colors.ink, fontSize: 21, letterSpacing: -0.6 },
  cardBody: { fontFamily: type.family, fontSize: type.body, lineHeight: 24, color: colors.muted, marginTop: 6 },
});
