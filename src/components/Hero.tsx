import { useState } from 'react';
import { Feather } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import HeroArtwork from './HeroArtwork';
import { colors, layout } from './programTheme';

type HeroProps = {
  title?: string;
  subtitle?: string;
  buttonLabel?: string;
  onButtonPress?: () => void;
  pageName?: string;
  infoHeading?: string;
  infoDescription?: string;
};

export default function Hero({
  title,
  subtitle = 'Learn to design and build software, then put those skills to work on client projects in the North Seattle College practicum.',
  buttonLabel = 'Explore the Program',
  onButtonPress,
  pageName,
  infoHeading,
  infoDescription,
}: HeroProps) {
  const { width } = useWindowDimensions();
  const split = width >= 760;
  const wide = width >= 900;
  const [focused, setFocused] = useState<'primary' | 'secondary'>();
  const primaryFocus = {
    onFocus: () => setFocused('primary'),
    onBlur: () => setFocused(undefined),
    style: StyleSheet.flatten([styles.primary, focused === 'primary' && styles.focused]),
  };
  const isStudentStory = pageName === 'student-story';
  const primaryContent = (
    <>
      <Text style={styles.primaryLabel}>{buttonLabel}</Text>
      <Feather name="arrow-right" size={18} color={colors.white} />
    </>
  );

  return (
    <View style={styles.section}>
      <View style={[styles.content, split && styles.splitContent, wide && styles.wideContent]}>
        <View style={[styles.copy, split && styles.wideColumn]}>
          <View style={styles.eyebrow}>
            <View style={styles.rule} />
            <Text style={styles.eyebrowLabel}>APPLICATION DEVELOPMENT</Text>
          </View>
          <Text role="heading" aria-level={1} style={[styles.heading, wide && styles.largeHeading]}>
            {title ?? <>Build what{'\n'}<Text style={styles.accent}>comes next.</Text></>}
          </Text>
          <Text style={styles.description}>{subtitle}</Text>
          {isStudentStory ? (
            <View style={styles.info}>
              <Text style={styles.infoHeading}>{infoHeading}</Text>
              <Text style={styles.description}>{infoDescription}</Text>
            </View>
          ) : (
            <View style={styles.actions}>
              {onButtonPress ? (
                <Pressable accessibilityRole="button" onPress={onButtonPress} {...primaryFocus}>
                  {primaryContent}
                </Pressable>
              ) : (
                <Link href="/about" asChild>
                  <Pressable accessibilityLabel={buttonLabel} {...primaryFocus}>{primaryContent}</Pressable>
                </Link>
              )}
              <Link href="/student" asChild>
                <Pressable
                  style={StyleSheet.flatten([styles.secondary, focused === 'secondary' && styles.focused])}
                  accessibilityLabel="Meet Our Students"
                  onFocus={() => setFocused('secondary')}
                  onBlur={() => setFocused(undefined)}>
                  <Text style={styles.secondaryLabel}>Meet Our Students</Text>
                  <Feather name="arrow-up-right" size={17} color={colors.ink} />
                </Pressable>
              </Link>
            </View>
          )}
        </View>
        <View accessible accessibilityRole="image" accessibilityLabel="An application interface, component layer, and circuit board in an exploded view"
          style={[styles.art, split && styles.wideColumn]}>
          <HeroArtwork />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { backgroundColor: colors.paper, borderBottomWidth: 1, borderBottomColor: colors.line },
  content: { maxWidth: layout.width, width: '100%', alignSelf: 'center', paddingHorizontal: layout.gutter, paddingVertical: 36, gap: 30 },
  splitContent: { flexDirection: 'row', alignItems: 'center', gap: 22 },
  wideContent: { gap: 48, paddingVertical: 50 },
  wideColumn: { flex: 1, minWidth: 0 },
  copy: { alignItems: 'flex-start' },
  eyebrow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 16 },
  rule: { width: 26, height: 2, backgroundColor: colors.teal },
  eyebrowLabel: { fontFamily: 'Inter', fontSize: 12, lineHeight: 18, fontWeight: '700', letterSpacing: 1.7, color: colors.teal },
  heading: { fontFamily: 'Inter', fontSize: 40, lineHeight: 43, fontWeight: '700', letterSpacing: -1.9, color: colors.ink },
  largeHeading: { fontSize: 60, lineHeight: 64, letterSpacing: -3 },
  accent: { color: colors.teal },
  description: { marginTop: 16, maxWidth: 460, fontFamily: 'Inter', fontSize: 17, lineHeight: 27, color: colors.muted },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 24, alignItems: 'center' },
  primary: { minHeight: 48, paddingHorizontal: 15, flexDirection: 'row', gap: 8, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.teal, borderRadius: 5 },
  primaryLabel: { fontFamily: 'Inter', fontSize: 14, lineHeight: 20, fontWeight: '700', color: colors.white },
  secondary: { minHeight: 48, paddingHorizontal: 8, flexDirection: 'row', gap: 6, alignItems: 'center', justifyContent: 'center' },
  secondaryLabel: { fontFamily: 'Inter', fontSize: 14, lineHeight: 20, fontWeight: '600', color: colors.ink },
  focused: { outlineColor: colors.teal, outlineWidth: 2, outlineStyle: 'solid', outlineOffset: 3 },
  info: { marginTop: 22 },
  infoHeading: { fontFamily: 'Inter', color: colors.ink, fontSize: 19, fontWeight: '700' },
  art: { backgroundColor: colors.ink, borderRadius: 12, overflow: 'hidden', aspectRatio: 520 / 380 },
});
