import { cloneElement, type ReactElement, type MouseEvent } from 'react';

type AnchorProps = {
  href?: string;
  accessibilityRole?: 'link';
  onClick?: (event: MouseEvent) => void;
};

// Storybook renders isolated components without Expo's file-based route tree.
export function Link({ href, children }: { href: string; children: ReactElement<AnchorProps> }) {
  return cloneElement(children, {
    href,
    accessibilityRole: 'link',
    onClick: (event: MouseEvent) => {
      event.preventDefault();
      children.props.onClick?.(event);
    },
  });
}
