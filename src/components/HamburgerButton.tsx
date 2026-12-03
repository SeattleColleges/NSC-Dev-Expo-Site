import Feather from '@expo/vector-icons/Feather';
import { useState, type Ref } from 'react';
import { Pressable, StyleSheet, type GestureResponderEvent, type View } from 'react-native';

import { colors } from './programTheme';

interface HamburgerButtonProps {
  onPress: (event: GestureResponderEvent) => void;
  expanded?: boolean;
  buttonRef?: Ref<View>;
}

export default function HamburgerButton({ onPress, expanded = false, buttonRef }: HamburgerButtonProps) {
  const [focused, setFocused] = useState(false);

  return (
    <Pressable
      ref={buttonRef}
      accessibilityRole="button"
      accessibilityLabel={expanded ? 'Close navigation menu' : 'Open navigation menu'}
      aria-expanded={expanded}
      onPress={onPress}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={({ pressed }) => [styles.button, pressed && styles.pressed, focused && styles.focused]}
    >
      <Feather name={expanded ? 'x' : 'menu'} size={23} color={colors.ink} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 44,
    height: 44,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { backgroundColor: colors.paper },
  focused: { outlineColor: colors.teal, outlineWidth: 2, outlineStyle: 'solid', outlineOffset: 2 },
});
