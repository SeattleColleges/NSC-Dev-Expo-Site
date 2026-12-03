import Feather from '@expo/vector-icons/Feather';
import { Link, usePathname } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Image, Platform, Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import HamburgerButton from './HamburgerButton';
import { colors, layout } from './programTheme';

const pages = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/student', label: 'Students' },
  { href: '/contact', label: 'Contact' },
] as const;

const utilityLinks = [
  { href: 'https://northseattle.edu/', label: 'College home' },
  { href: 'https://northseattle.edu/students', label: 'Student resources' },
  { href: 'https://northseattle.edu/advising', label: 'Advising' },
] as const;

function UtilityBar() {
  const [focus, setFocus] = useState('');
  return (
    <View style={styles.utility}>
      <View style={styles.utilityInner} role="navigation" accessibilityLabel="College resources">
        {utilityLinks.map(({ href, label }, i) => (
          <Link key={href} href={href} asChild>
            <Pressable accessibilityLabel={label}
              onFocus={() => setFocus(href)} onBlur={() => setFocus('')}
              style={StyleSheet.flatten([styles.utilityLink, i === 0 && styles.collegeHome, focus === href && styles.utilityFocus])}>
              {i === 0 && <Feather aria-hidden name="arrow-up-right" size={13} color="#FFFFFF" />}
              <Text style={styles.utilityLabel}>{label}</Text>
            </Pressable>
          </Link>
        ))}
      </View>
    </View>
  );
}

function PageLinks({ mobile = false, closeMenu }: { mobile?: boolean; closeMenu: () => void }) {
  const route = usePathname();
  const pathname = route === '/app-dev' ? '/about' : route;
  const [focused, setFocused] = useState<string>();
  const [hovered, setHovered] = useState<string>();
  return (
    <View role="navigation" accessibilityLabel="Main" style={mobile ? styles.mobileLinks : styles.desktopLinks}>
      {pages.map(({ href, label }) => (
        <Link key={href} href={href} asChild onPress={closeMenu}>
          <Pressable accessibilityLabel={label} aria-current={pathname === href ? 'page' : undefined}
            onFocus={() => setFocused(href)} onBlur={() => setFocused(undefined)}
            onHoverIn={() => setHovered(href)} onHoverOut={() => setHovered(undefined)}
            style={StyleSheet.flatten([styles.link, mobile && styles.mobileLink, hovered === href && styles.hovered, focused === href && styles.focused])}>
            <Text style={[styles.linkText, pathname === href && styles.accent]}>{label}</Text>
            {pathname === href && <View style={mobile ? styles.mobileMarker : styles.marker} />}
          </Pressable>
        </Link>
      ))}
    </View>
  );
}

export default function Navbar() {
  const { width } = useWindowDimensions();
  const mobile = width < 820;
  const narrow = width < 540;
  const logoWidth = narrow ? 160 : 204;
  const pathname = usePathname();
  const trigger = useRef<View>(null);
  const [open, setOpen] = useState(false);
  const [brandFocused, setBrandFocused] = useState(false);

  useEffect(() => { setOpen(false); }, [mobile, pathname]);
  useEffect(() => {
    if (!open || Platform.OS !== 'web') return;
    const dismiss = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    document.addEventListener('keydown', dismiss);
    return () => document.removeEventListener('keydown', dismiss);
  }, [open]);

  const closeMenu = () => setOpen(false);
  return (
    <View role="banner" style={styles.header}>
      <UtilityBar />
      <View style={[styles.bar, narrow && styles.narrowBar]}>
        <Link href="/" asChild onPress={closeMenu}>
          <Pressable accessibilityLabel="North Seattle Application Development home"
            style={StyleSheet.flatten([styles.brand, narrow && styles.stackedBrand, brandFocused && styles.focused])}
            onFocus={() => setBrandFocused(true)} onBlur={() => setBrandFocused(false)}>
            <Image source={require('../../assets/nsc/identity/north-seattle-horizontal.png')}
              accessibilityLabel="North Seattle College" resizeMode="contain"
              style={{ width: logoWidth, height: logoWidth * 185 / 957 }} />
            <View style={narrow ? undefined : styles.brandDivider}>
              <Text style={[styles.program, narrow && styles.smallProgram]}>Application Development</Text>
            </View>
          </Pressable>
        </Link>
        {mobile ? (
          <HamburgerButton buttonRef={trigger} expanded={open} onPress={() => setOpen(value => !value)} />
        ) : <PageLinks closeMenu={closeMenu} />}
      </View>
      {mobile && open && <PageLinks mobile closeMenu={closeMenu} />}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { backgroundColor: colors.white, borderBottomWidth: 1, borderColor: colors.line },
  utility: { backgroundColor: '#12355D' },
  utilityInner: { width: '100%', maxWidth: layout.width, alignSelf: 'center', paddingHorizontal: layout.gutter, minHeight: 32, flexDirection: 'row', alignItems: 'center', gap: 14 },
  utilityLink: { minHeight: 28, justifyContent: 'center', alignItems: 'center', flexDirection: 'row', gap: 4 },
  collegeHome: { marginRight: 'auto' },
  utilityLabel: { color: colors.white, fontFamily: 'Inter', fontSize: 12, lineHeight: 17, fontWeight: '500' },
  utilityFocus: { outlineWidth: 2, outlineStyle: 'solid', outlineColor: colors.green },
  bar: { width: '100%', maxWidth: layout.width, alignSelf: 'center', minHeight: 84, paddingHorizontal: layout.gutter, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  narrowBar: { minHeight: 82 },
  brand: { alignItems: 'center', flexDirection: 'row', gap: 20, minHeight: 44 },
  stackedBrand: { alignItems: 'flex-start', flexDirection: 'column', gap: 6, paddingVertical: 9 },
  brandDivider: { borderLeftWidth: 1, borderColor: '#BFCDDA', paddingLeft: 20, paddingVertical: 7 },
  program: { fontFamily: 'Inter', fontSize: 16, lineHeight: 21, fontWeight: '600', color: colors.ink },
  smallProgram: { fontSize: 13, lineHeight: 17, fontWeight: '600' },
  desktopLinks: { flexDirection: 'row', gap: 5 },
  mobileLinks: { paddingHorizontal: layout.gutter, paddingBottom: 10, gap: 1 },
  link: { minHeight: 44, paddingHorizontal: 12, alignItems: 'center', justifyContent: 'center' },
  linkText: { fontFamily: 'Inter', fontSize: 15, fontWeight: '600', color: colors.ink },
  mobileLink: { alignItems: 'flex-start' },
  accent: { color: colors.blue },
  hovered: { backgroundColor: '#F0F5F8' },
  focused: { outlineColor: colors.blue, outlineWidth: 2, outlineStyle: 'solid', outlineOffset: 2 },
  marker: { position: 'absolute', height: 3, bottom: 0, left: 12, right: 12, backgroundColor: colors.blue },
  mobileMarker: { position: 'absolute', width: 3, top: 10, bottom: 10, left: 0, backgroundColor: colors.blue },
});
