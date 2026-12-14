import { renderToString } from "@solidjs/web";

import { Document } from "./components/document.tsx";
import { Layout } from "./components/layout.tsx";
import { markProperNounsInHtml } from "./lib/proper-nouns.ts";
import { Page } from "./page.tsx";

export const page = markProperNounsInHtml(
  `<!DOCTYPE html>${renderToString(() => (
    <Document>
      <Layout>
        <Page />
      </Layout>
    </Document>
  ))}`,
);
