import React from "react";

const lazyDefault = <
  T extends React.ComponentType<any>
>(importer: () => Promise<{ default: T }>) => React.lazy(importer);

export const withSuspense =
  <P extends object>(
    Comp: React.LazyExoticComponent<React.ComponentType<P>>,
    fallback: React.ReactNode = null
  ) =>
  (props: P) =>
    (
      React.createElement(
        React.Suspense,
        { fallback },
        React.createElement(Comp, props)
      )
    );

/** react-select (default export) */
export const Select = lazyDefault<
  typeof import("react-select")["default"]
>(() => import("react-select"));

/** react-fast-marquee (default export) */
export const Marquee = lazyDefault<
  typeof import("react-fast-marquee")["default"]
>(() => import("react-fast-marquee"));

