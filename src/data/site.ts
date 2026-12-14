export const timeline = [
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
