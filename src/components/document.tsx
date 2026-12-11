import type { ParentProps } from "solid-js";

import { colorsCSS } from "../styles/colors.ts";

import siteCSS from "../styles/site.css?url";

export function Document(props: ParentProps) {
  return (
    <html lang="ko">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <title>David Lee</title>
        {/* oxlint-disable-next-line solid/no-innerhtml */}
        <style innerHTML={colorsCSS} />
        <link rel="stylesheet" href={siteCSS} />
      </head>
      <body>{props.children}</body>
    </html>
  );
}
