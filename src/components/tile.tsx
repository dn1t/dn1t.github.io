import { For } from "solid-js";

import type { StarredProject } from "../data/stars.ts";

const timeline = [
  { period: "2026–", title: "Hansung University", detail: "Student" },
  { period: "2020–", title: "remote-kakao", detail: "Author and maintainer" },
  { period: "2018", title: "Joined GitHub", detail: "@dn1t" },
  { period: "2017", title: "Started programming", detail: "" },
];

export type Project = {
  name: string;
  description: string;
  stack: string[];
  year: string;
  href?: string;
  repo?: string;
};

export const projects: Project[] = [
  {
    name: "remote-kakao",
    description:
      "Bridges Node.js and KakaoTalk running on your devices, with one API across platforms and transports.",
    stack: ["TypeScript"],
    year: "2020",
    href: "https://github.com/dn1t/remote-kakao",
  },
  {
    name: "Backspin",
    description:
      "A music backlog app that gets you to listen, by linking albums through shared credits.",
    stack: ["Swift"],
    year: "2026",
    href: "https://github.com/dn1t/Backspin",
  },
  {
    name: "The NoIE License",
    description: "A license created to expel Internet Explorer, the enemy of web standards.",
    stack: ["License"],
    year: "2020",
    href: "https://github.com/dn1t/The-NoIE-License",
  },
  {
    name: "Seongbuk DRT",
    description:
      "Late-night ride-home bus for Seongbuk-gu students. Routes and timetables are built from each night’s bookings.",
    stack: ["TypeScript", "Solid"],
    year: "2026",
    href: "https://github.com/dn1t/hansung-seongbuk-drt",
  },
];

const rows = `repeat(${timeline.length - 1},round(down,calc(100%/${timeline.length}),1px)) 1fr`;

export function IntroTile() {
  return (
    <li class="tile">
      <h1 class="intro-text">
        <span class="muted">Student developer and designer in Seoul.</span> Making apps for iOS and
        the web.
      </h1>
      <h2 class="sr-only">Timeline</h2>
      <ul role="list" class="timeline" style={{ "--rows": rows }}>
        <For each={timeline}>
          {(item) => (
            <li>
              <span class="timeline-period muted num">{item.period}</span>
              <span class="timeline-title">{item.title}</span>
              <span class="timeline-detail muted">{item.detail}</span>
            </li>
          )}
        </For>
      </ul>
    </li>
  );
}

const images = import.meta.glob<string>("../assets/projects/*.{webp,avif,png,jpg,jpeg}", {
  eager: true,
  query: "?url",
  import: "default",
});

const imageFor = (name: string) => {
  const slug = name.toLowerCase().replace(/\s+/g, "-");
  return Object.entries(images).find(
    ([path]) =>
      path
        .split("/")
        .pop()!
        .replace(/\.[^.]+$/, "") === slug,
  )?.[1];
};

const ko = (s: string) => (/[가-힣]/.test(s) ? "ko" : undefined);

export function ProjectTile(props: { project: StarredProject }) {
  const p = () => props.project;
  const external = () => p().href?.startsWith("http");
  const image = () => imageFor(p().name);

  const body = () => (
    <>
      <span lang={ko(p().name)}>
        {p().name}
        {external() && <span class="sr-only"> (opens in a new tab)</span>}
      </span>
      <span class="tile-desc muted" lang={ko(p().description)}>
        {p().description}
      </span>
      {image() && (
        <span class="tile-image">
          <img src={image()} alt="" loading="lazy" decoding="async" />
        </span>
      )}
      <span class="tile-label muted">
        <span class="keep-case">
          {p().stack.length < 2
            ? (p().stack[0] ?? "")
            : `${p().stack.slice(0, -1).join(", ")} & ${p().stack.at(-1)}`}
        </span>
        <span class="tile-meta">
          {p().year}
          {p().stars && <span class="tile-stars">★{p().stars}</span>}
        </span>
      </span>
    </>
  );

  return (
    <li class="cell">
      {p().href ? (
        <a
          href={p().href}
          target={external() ? "_blank" : undefined}
          rel={external() ? "noopener noreferrer" : undefined}
          class="tile tile-link"
        >
          {body()}
        </a>
      ) : (
        <div class="tile">{body()}</div>
      )}
    </li>
  );
}
