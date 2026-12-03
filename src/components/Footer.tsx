import { useState } from "react";
import { Link, type Href } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { Image, Pressable, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import { colors, layout } from "./programTheme";

type FooterLinkProps = {
  href: Href;
  label: string;
  icon?: "instagram" | "youtube";
};

function FooterLink({ href, label, icon }: FooterLinkProps) {
  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState(false);

  const [pressed, setPressed] = useState(false);

  return (
    <Link href={href} asChild>
      <Pressable
        accessibilityLabel={label}
        accessibilityRole="link"
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onHoverIn={() => setHovered(true)}
        onHoverOut={() => setHovered(false)}
        onPressIn={() => setPressed(true)}
        onPressOut={() => setPressed(false)}
        style={StyleSheet.flatten([
          styles.link,
          Boolean(icon) && styles.iconLink,
          (hovered || pressed) && styles.active,
          focused && styles.focus,
        ])}
      >
        {icon ? (
          <Feather name={icon} size={17} color={colors.white} />
        ) : (
          <Text style={styles.linkLabel}>{label}</Text>
        )}
      </Pressable>
    </Link>
  );
}

export default function Footer() {
  const { width } = useWindowDimensions();
  const desktop = width >= 760;

  return (
    <View style={styles.footer} role="contentinfo">
      <View style={styles.container}>
        <View style={[styles.columns, desktop && styles.columnsWide]}>
          <View style={[styles.group, desktop && styles.identityWide]}>
            <Image accessibilityLabel="North Seattle College" resizeMode="contain"
              source={require("../../assets/nsc/identity/north-seattle-horizontal-white.png")}
              style={styles.logo} />
            <Text style={styles.title}>Application Development</Text>
            <View style={styles.socialLinks}>
              <FooterLink
                label="North Seattle College on Instagram"
                href="https://www.instagram.com/north_seattle_college/"
                icon="instagram"
              />
              <FooterLink
                label="North Seattle College on YouTube"
                href="https://www.youtube.com/channel/UC4rAdQNq9lAYpZ3CUPS-mVQ"
                icon="youtube"
              />
            </View>
          </View>

          <View style={[styles.group, desktop && styles.columnWide]} role="navigation" accessibilityLabel="Footer navigation">
            <Text style={styles.groupTitle}>Explore</Text>
            <FooterLink label="Program overview" href="/about" />
            <FooterLink label="Home" href="/" />
            <FooterLink label="Students" href="/student" />
            <FooterLink label="Contact" href="/contact" />
          </View>

          <View style={[styles.group, desktop && styles.columnWide]}>
            <Text style={styles.groupTitle}>Campus contact</Text>
            <Text style={styles.detail}>9600 College Way North{"\n"}Seattle, WA 98103</Text>
            <FooterLink label="206.934.3600" href="tel:+12069343600" />
          </View>
        </View>
        <View style={styles.bottom}>
          <Text style={styles.copyright}>© {new Date().getFullYear()} North Seattle College</Text>
          <FooterLink label="Privacy notice" href="https://www.seattlecolleges.edu/about/privacy-notice" />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: { backgroundColor: "#12355D", width: "100%", borderTopWidth: 4, borderColor: colors.green },
  container: { width: "100%", maxWidth: layout.width, alignSelf: "center", paddingHorizontal: layout.gutter },
  columns: { paddingVertical: 36, gap: 24 },
  columnsWide: { flexDirection: "row", gap: 48, paddingVertical: 48 },
  group: { alignItems: "flex-start" },
  identityWide: { flex: 1.6 },
  columnWide: { flex: 1 },
  logo: { width: 200, height: 200 * 185 / 957, marginBottom: 14 },
  title: { color: colors.white, fontFamily: "Inter", fontWeight: "700", fontSize: 17, lineHeight: 24, marginBottom: 4 },
  detail: { color: "#E4EAF1", fontFamily: "Inter", fontSize: 14, lineHeight: 23 },
  groupTitle: { color: colors.white, fontFamily: "Inter", fontWeight: "600", fontSize: 15, lineHeight: 22, marginBottom: 8 },
  socialLinks: { flexDirection: "row", gap: 8, marginTop: 12 },
  link: { minHeight: 36, justifyContent: "center", alignItems: "center", alignSelf: "flex-start", borderWidth: 2, borderColor: "transparent", borderRadius: 4, paddingHorizontal: 2 },
  iconLink: { minHeight: 44, width: 44, borderWidth: 1, borderColor: "#597181", borderRadius: 22 },
  active: { backgroundColor: "#214979" },
  focus: { borderColor: "#95CA59", backgroundColor: "#214979" },
  linkLabel: { color: colors.white, fontFamily: "Inter", fontSize: 14, lineHeight: 20, textDecorationLine: "underline" },
  bottom: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 8, borderTopWidth: 1, borderTopColor: "#395563", paddingVertical: 12 },
  copyright: { color: "#E4EAF1", fontFamily: "Inter", fontSize: 13, lineHeight: 20 },
});
