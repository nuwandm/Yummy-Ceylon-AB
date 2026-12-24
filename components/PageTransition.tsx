import { ViewTransition } from "react";

// Page content fades and rises in on navigation, while the old page drifts away. The header sits outside,
// so it stays put. Browsers without the View Transitions API simply switch pages as before.
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      {children}
    </ViewTransition>
  );
}
