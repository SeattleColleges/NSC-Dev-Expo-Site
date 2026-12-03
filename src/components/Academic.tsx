import { useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import { Link, type Href } from 'expo-router';
import { colors, layout, type } from './programTheme';

export function Section({ children, tone = 'white' }: { children: ReactNode; tone?: 'white' | 'light' | 'blue' }) {
  const { width } = useWindowDimensions();
  return (
    <View style={{ backgroundColor: { white: colors.white, light: colors.paper, blue: colors.blue }[tone] }}>
      <View style={[styles.section, { paddingVertical: width >= 760 ? 54 : 32 }]}>{children}</View>
    </View>
  );
}

export function Title({ children, level = 2, light }: { children: ReactNode; level?: 1 | 2 | 3; light?: boolean }) {
  const { width } = useWindowDimensions();
  const size = (width >= 760 ? [54, 36, 23] : [38, 29, 21])[level - 1];
  return <Text role="heading" aria-level={level} style={[styles.title, {
    fontSize: size, lineHeight: Math.ceil(size * 1.15), letterSpacing: -size * 0.036,
    color: light ? colors.white : colors.ink,
  }]}>{children}</Text>;
}

export function Body({ children, light }: { children: ReactNode; light?: boolean }) {
  return <Text style={[styles.body, light && { color: colors.white }]}>{children}</Text>;
}

type ActionVariant = 'primary' | 'secondary' | 'light' | 'text';
export function Action({ label, href, variant = 'primary' }: { label: string; href: string; variant?: ActionVariant }) {
  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const textColor = variant === 'primary' ? colors.white : variant === 'light' ? colors.ink : colors.blue;
  return (
    <Link href={href as Href} asChild>
      <Pressable accessibilityRole="link" accessibilityLabel={label}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        onHoverIn={() => setHovered(true)} onHoverOut={() => setHovered(false)}
        style={StyleSheet.flatten([styles.action, styles[variant], focused && styles.focus,
          focused && variant === 'light' && { outlineColor: colors.white }])}>
        <Text style={[styles.label, { color: textColor }, hovered && styles.underline]}>{label}</Text>
        <Feather aria-hidden name={href.startsWith('http') ? 'arrow-up-right' : 'arrow-right'} size={17} color={textColor} />
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  section: { width: '100%', maxWidth: layout.width, alignSelf: 'center', paddingHorizontal: layout.gutter, gap: 18 },
  title: { fontFamily: type.family, fontWeight: '700' },
  body: { fontFamily: type.family, fontSize: 17, lineHeight: 27, color: colors.muted, maxWidth: 720 },
  action: { maxWidth: '100%', minHeight: layout.controlHeight, alignSelf: 'flex-start', alignItems: 'center',
    flexDirection: 'row', gap: 9, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 3, borderWidth: 1 },
  label: { flexShrink: 1, fontFamily: type.family, fontSize: 15, lineHeight: 21, fontWeight: '600' },
  primary: { backgroundColor: colors.blue, borderColor: colors.blue },
  secondary: { backgroundColor: colors.white, borderColor: colors.blue },
  light: { backgroundColor: colors.green, borderColor: colors.green },
  text: { paddingHorizontal: 0, borderColor: 'transparent' },
  underline: { textDecorationLine: 'underline' },
  focus: { outlineStyle: 'solid', outlineWidth: 3, outlineOffset: 2, outlineColor: colors.ink },
});
