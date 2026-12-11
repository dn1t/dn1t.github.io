import { renderToString } from "@solidjs/web";

import { Document } from "./components/document.tsx";
import { Layout } from "./components/layout.tsx";
import { Page } from "./page.tsx";

export const page = `<!DOCTYPE html>${renderToString(() => (
  <Document>
    <Layout>
      <Page />
    </Layout>
  </Document>
))}`;
