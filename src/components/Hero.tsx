import { useState } from 'react';
import Feather from '@expo/vector-icons/Feather';
import { LinearGradient } from 'expo-linear-gradient';
import { Link, type Href } from 'expo-router';
import { Image, Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import content from '../../assets/nsc/site-content.json';
import { colors, layout } from './programTheme';

const heroImage = require('../../assets/nsc/assets/nsc-collaboration-hero.png');
const blue = colors.blue;
const { hero, ctas } = content.home;

type HeroProps = {
  title?: string;
  subtitle?: string;
  buttonLabel?: string;
  onButtonPress?: () => void;
  pageName?: string;
  infoHeading?: string;
  infoDescription?: string;
};

function HeroAction({ label, href, onPress, secondary = false }: {
  label: string;
  href: string;
  onPress?: () => void;
  secondary?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const button = (
    <Pressable
      accessibilityLabel={label}
      accessibilityRole={onPress ? 'button' : 'link'}
      onPress={onPress}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      style={StyleSheet.flatten([
        styles.button, secondary ? styles.secondary : styles.primary,
        hovered && (secondary ? styles.secondaryHover : styles.primaryHover),
        focused && styles.focused,
      ])}>
      <Text style={[styles.buttonText, secondary && styles.lightText]}>{label}</Text>
      <Feather aria-hidden name={secondary ? 'arrow-up-right' : 'arrow-right'} size={17} color={secondary ? '#FFFFFF' : '#102844'} />
    </Pressable>
  );
  return onPress ? button : <Link href={href as Href} asChild>{button}</Link>;
}

export default function Hero({ title = hero.heading, subtitle, buttonLabel = ctas[0].label,
  onButtonPress, pageName, infoHeading, infoDescription }: HeroProps) {
  const { width } = useWindowDimensions();
  const wide = width >= 900;
  return (
    <View style={styles.hero}>
      <View style={wide ? styles.wideImage : [styles.mobileImage, { height: Math.min(320, width * 0.54) }]}>
        <Image source={heroImage} resizeMode="cover" style={styles.image}
          accessible accessibilityLabel="Illustrative scene of adult learners reviewing a software prototype together." />
        {wide && <LinearGradient pointerEvents="none" colors={[blue, 'rgba(12,72,155,0.85)', 'rgba(12,72,155,0)']}
          start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} locations={[0, 0.18, 1]} style={styles.fade} />}
      </View>
      <View style={[styles.frame, wide && styles.wideFrame]}>
        <View style={wide ? styles.wideCopy : styles.copy}>
          <View style={styles.rule} />
          <Text style={styles.label}>{hero.eyebrow}</Text>
          <Text role="heading" aria-level={1} style={[styles.heading, wide && styles.largeHeading]}>{title}</Text>
          <Text style={styles.description}>{subtitle ?? hero.introduction}</Text>
          {pageName === 'student-story' ? (
            <View style={styles.info}>
              <Text style={styles.buttonText}>{infoHeading}</Text>
              <Text style={styles.infoDescription}>{infoDescription}</Text>
            </View>
          ) : (
            <View style={styles.actions}>
              <HeroAction href={ctas[0].href} label={buttonLabel} onPress={onButtonPress} />
              <HeroAction href={ctas[1].href} label={ctas[1].label} secondary />
            </View>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { backgroundColor: blue },
  frame: { width: '100%', maxWidth: layout.width, alignSelf: 'center', paddingHorizontal: layout.gutter, paddingVertical: 32 },
  wideFrame: { paddingVertical: 68, minHeight: 445, justifyContent: 'center' },
  copy: { alignItems: 'flex-start', maxWidth: 620 },
  wideCopy: { width: '44%', alignItems: 'flex-start' },
  wideImage: { position: 'absolute', top: 0, right: 0, bottom: 0, width: '58%' },
  mobileImage: { width: '100%' },
  image: { width: '100%', height: '100%' },
  fade: { position: 'absolute', top: 0, bottom: 0, left: 0, width: '26%' },
  rule: { width: 46, height: 4, backgroundColor: colors.green, marginBottom: 16 },
  label: { fontFamily: 'Inter', fontWeight: '700', color: '#FFFFFF', fontSize: 12, letterSpacing: 1.7, textTransform: 'uppercase' },
  heading: { color: '#FFFFFF', fontFamily: 'Inter', fontWeight: '700', fontSize: 41, lineHeight: 44, letterSpacing: -1.8, marginTop: 10 },
  largeHeading: { fontSize: 62, lineHeight: 64, letterSpacing: -2.6 },
  description: { color: '#FFFFFF', fontFamily: 'Inter', fontSize: 18, lineHeight: 28, marginTop: 16, maxWidth: 475 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 24 },
  button: { minHeight: 46, borderRadius: 3, borderWidth: 1, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', gap: 8 },
  primary: { backgroundColor: colors.green, borderColor: colors.green },
  secondary: { borderColor: '#C1D6F0', backgroundColor: blue },
  primaryHover: { backgroundColor: '#B0DA7E' },
  secondaryHover: { backgroundColor: '#153969' },
  buttonText: { fontFamily: 'Inter', fontWeight: '700', fontSize: 14, color: '#102844' },
  lightText: { color: '#FFFFFF' },
  focused: { outlineWidth: 2, outlineStyle: 'solid', outlineColor: '#FFFFFF', outlineOffset: 3 },
  info: { backgroundColor: '#FFFFFF', padding: 16, marginTop: 20, gap: 5 },
  infoDescription: { fontFamily: 'Inter', fontSize: 16, lineHeight: 24, color: '#253B4B' },
});
