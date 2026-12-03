import Feather from '@expo/vector-icons/Feather';
import { Link, usePathname } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import HamburgerButton from './HamburgerButton';
import { colors, layout } from './programTheme';

const pages = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/student', label: 'Students' },
  { href: '/contact', label: 'Contact' },
] as const;

interface PageLinksProps {
  mobile?: boolean;
  closeMenu: () => void;
}

function PageLinks({ mobile = false, closeMenu }: PageLinksProps) {
  const pathname = usePathname();
  const [focused, setFocused] = useState<string>();
  const [hovered, setHovered] = useState<string>();

  return (
    <View role="navigation" accessibilityLabel="Main" style={mobile ? styles.mobileLinks : styles.desktopLinks}>
      {pages.map(({ href, label }) => {
        const active = pathname === href;
        const contact = href === '/contact';
        return (
          <Link key={href} href={href} asChild onPress={closeMenu}>
            <Pressable
              aria-current={active ? 'page' : undefined}
              onFocus={() => setFocused(href)}
              onBlur={() => setFocused(undefined)}
              onHoverIn={() => setHovered(href)}
              onHoverOut={() => setHovered(undefined)}
              style={StyleSheet.flatten([
                styles.link, mobile && styles.mobileLink, contact && styles.contactLink,
                hovered === href && styles.hovered, focused === href && styles.focused,
              ])}
            >
              <Text style={[styles.linkText, (active || contact) && styles.accent]}>{label}</Text>
              {contact && <Feather aria-hidden name="arrow-right" size={15} color={colors.teal} />}
              {active && <View style={mobile ? styles.activeMarkerMobile : styles.activeMarker} />}
            </Pressable>
          </Link>
        );
      })}
    </View>
  );
}

export default function Navbar() {
  const { width } = useWindowDimensions();
  const mobile = width < 720;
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
    <View style={styles.header}>
      <View style={styles.bar}>
        <Link href="/" asChild onPress={closeMenu}>
          <Pressable
            accessibilityLabel="North Seattle Application Development home"
            style={StyleSheet.flatten([styles.brand, brandFocused && styles.focused])}
            onFocus={() => setBrandFocused(true)}
            onBlur={() => setBrandFocused(false)}
          >
            <View style={styles.mark}>
              <Feather name="code" size={24} color="#A4E9D3" />
            </View>
            <View>
              <Text style={styles.college}>North Seattle</Text>
              <Text style={styles.program}>Application Development</Text>
            </View>
          </Pressable>
        </Link>
        {mobile ? (
          <HamburgerButton buttonRef={trigger} expanded={open} onPress={() => setOpen(value => !value)} />
        ) : (
          <PageLinks closeMenu={closeMenu} />
        )}
      </View>
      {mobile && open && <PageLinks mobile closeMenu={closeMenu} />}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { backgroundColor: colors.white, borderBottomWidth: 1, borderColor: colors.line },
  bar: {
    width: '100%', maxWidth: layout.width, alignSelf: 'center', minHeight: 75,
    paddingHorizontal: layout.gutter, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
  },
  brand: { flexDirection: 'row', gap: 10, minHeight: 44, alignItems: 'center', borderRadius: 5 },
  mark: { width: 38, height: 38, alignItems: 'center', justifyContent: 'center', borderRadius: 9, backgroundColor: colors.ink },
  college: { fontFamily: 'Inter', fontSize: 20, lineHeight: 23, fontWeight: '700', letterSpacing: -0.7, color: colors.ink },
  program: { fontFamily: 'Inter', fontSize: 12, lineHeight: 16, fontWeight: '500', color: colors.muted },
  desktopLinks: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  mobileLinks: { paddingHorizontal: layout.gutter, paddingBottom: 12, gap: 3 },
  link: { minHeight: 44, paddingHorizontal: 13, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5, borderRadius: 4 },
  linkText: { fontFamily: 'Inter', fontWeight: '600', fontSize: 15, color: colors.ink },
  mobileLink: { alignSelf: 'stretch', justifyContent: 'flex-start' },
  contactLink: { borderWidth: 1, borderColor: colors.line, borderRadius: 6 },
  accent: { color: colors.teal },
  hovered: { backgroundColor: colors.paper },
  focused: { outlineColor: colors.teal, outlineWidth: 2, outlineStyle: 'solid', outlineOffset: 2 },
  activeMarker: { position: 'absolute', bottom: 1, left: 13, right: 13, height: 2, backgroundColor: colors.teal },
  activeMarkerMobile: { position: 'absolute', left: 1, top: 12, bottom: 12, width: 2, backgroundColor: colors.teal },
});
