import React from 'react';

type Props = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'onClick'> & {
  to: string;
  onNavigate: () => void;
};

/** In-app navigation as a real link, so crawlers and "open in new tab" can follow it. */
export const NavLink: React.FC<Props> = ({ to, onNavigate, children, ...rest }) => (
  <a
    {...rest}
    href={to}
    onClick={(e) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      onNavigate();
    }}
  >
    {children}
  </a>
);
