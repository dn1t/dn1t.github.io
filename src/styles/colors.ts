import {
  gray,
  grayDark,
  grayDarkP3,
  grayP3,
  tomato,
  tomatoDark,
  tomatoDarkP3,
  tomatoP3,
} from "@radix-ui/colors";

type Scale = Record<string, string>;

// { gray9: "#8d8d8d" } -> "--gray-9:#8d8d8d;"
const vars = (...scales: Scale[]) =>
  scales
    .flatMap((scale) =>
      Object.entries(scale).map(([key, value]) => `--${key.replace(/(\d+)$/, "-$1")}:${value};`),
    )
    .join("");

export const colorsCSS = [
  `:root{${vars(gray, tomato)}}`,
  `@media (prefers-color-scheme: dark){:root{${vars(grayDark, tomatoDark)}}}`,
  `@supports (color: color(display-p3 1 1 1)){`,
  `@media (color-gamut: p3){:root{${vars(grayP3, tomatoP3)}}}`,
  `@media (color-gamut: p3) and (prefers-color-scheme: dark){:root{${vars(grayDarkP3, tomatoDarkP3)}}}`,
  `}`,
].join("");
