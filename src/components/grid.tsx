import type { JSX } from "@solidjs/web";
import { For } from "solid-js";

export function Grid(props: { count: number; screen?: boolean; children: JSX.Element }) {
  const fillers = () => {
    const fillMd = (2 - (props.count % 2)) % 2;
    const fillLg = (3 - (props.count % 3)) % 3;
    return Array.from({ length: Math.max(fillMd, fillLg) }, (_, i) =>
      ["filler", i < fillMd && "md", i < fillLg && "lg"].filter(Boolean).join(" "),
    );
  };

  return (
    <ul role="list" class={props.screen ? "grid screen" : "grid"}>
      {props.children}
      <For each={fillers()}>{(cls) => <li aria-hidden="true" class={cls} />}</For>
    </ul>
  );
}
