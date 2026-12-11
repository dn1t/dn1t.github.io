import type { ParentProps } from "solid-js";

import { Bar } from "./bar.tsx";

export function Layout(props: ParentProps) {
  return (
    <>
      <a class="sr-only skip" href="#main">
        Skip to content
      </a>
      <Bar />
      <main id="main">{props.children}</main>
    </>
  );
}
