import { projects } from "../components/tile.tsx";

const terms = [
  "Seoul",
  "Seongbuk-gu",
  "Hansung University",
  // languages, tools
  "TypeScript",
  "JavaScript",
  "Objective-C",
  "Swift",
  "Solid",
  "Node.js",
  "API",
  "iOS",
  // platforms
  "KakaoTalk",
  "GitHub",
  "Instagram",
  "Internet Explorer",
  // projects
  ...projects.map((p) => p.name),
];

const pattern = new RegExp(
  `(?<![\\w.@-])(?:${terms
    .sort((a, b) => b.length - a.length)
    .map(RegExp.escape)
    .join("|")})(?![\\w-])`,
  "g",
);

export const markProperNounsInHtml = (html: string) =>
  html.replace(/<main[\s\S]*<\/main>/, (main) =>
    main.replace(/(?<=>)[^<]+/g, (text) =>
      text.replace(pattern, '<span class="keep-case">$&</span>'),
    ),
  );
