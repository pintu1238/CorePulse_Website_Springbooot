export function Arrow({ dir = "right" }) {
  const d = dir === "left" ? "M12 5 6 10l6 5" : "M8 5l6 5-6 5";
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Heart({ on }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 20s-7-4.4-7-9a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 4.6-7 9-7 9z" fill={on ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function IconTruck() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M3 20h3.2l1.4-4.2A2 2 0 0 1 9.5 14.5h9.2a2 2 0 0 1 1.9 1.4L22 20h3.2a2 2 0 0 1 2 1.6l.6 3.2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M6 24.5h16.5M8.5 24.5a2.2 2.2 0 1 0 .1 0M22.2 24.5a2.2 2.2 0 1 0 .1 0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function IconShield() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16 4 27 8v7.4c0 6.2-4.2 10.2-11 12.2C9.2 25.6 5 21.6 5 15.4V8l11-4z" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="m11 16 3.2 3.2L21 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function IconBag() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M8 12h16l-1.2 13.2a2 2 0 0 1-2 1.8H11.2a2 2 0 0 1-2-1.8L8 12z" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 12V9.5a4 4 0 0 1 8 0V12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function MenuIcon() {
  return (
    <svg width="22" height="16" viewBox="0 0 22 16" aria-hidden="true">
      <path d="M1 1.5h20M1 8h20M1 14.5h20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="8" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M5 19.2c1.4-3 3.8-4.4 7-4.4s5.6 1.4 7 4.4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 6h15l-1.4 8.2a2 2 0 0 1-2 1.6H9.2a2 2 0 0 1-2-1.5L5 6z" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M5 6 4 3H2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="9" cy="20" r="1.2" fill="currentColor" />
      <circle cx="17" cy="20" r="1.2" fill="currentColor" />
    </svg>
  );
}
