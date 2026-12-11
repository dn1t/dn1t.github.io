import type { ParentProps } from "solid-js";

export default function Document(props: ParentProps) {
  return (
    <html lang="ko">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <title>David Lee</title>
      </head>
      <body>{props.children}</body>
    </html>
  );
}
