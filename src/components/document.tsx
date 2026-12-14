import type { ParentProps } from "solid-js";

import switzer from "../assets/switzer.woff2?url";
import { colorsCSS } from "../styles/colors.ts";

import siteCSS from "../styles/site.css?url";

const title = "david lee";
const description = "Student developer and designer in Seoul. Making apps for iOS and the web.";
const url = "https://tica.fun/";

const copyScript = `addEventListener("copy",()=>{for(const{style}of document.querySelectorAll("body,.bar")){style.textTransform="none";setTimeout(()=>style.textTransform="")}})`;

export function Document(props: ParentProps) {
  return (
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <link rel="preload" as="font" type="font/woff2" href={switzer} crossorigin="anonymous" />
        {/* oxlint-disable-next-line solid/no-innerhtml */}
        <style innerHTML={colorsCSS} />
        <link rel="stylesheet" href={siteCSS} />
        {/* oxlint-disable-next-line solid/no-innerhtml */}
        <script innerHTML={copyScript} />
      </head>
      <body>{props.children}</body>
    </html>
  );
}
