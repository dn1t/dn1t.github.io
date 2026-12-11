import { renderToString } from "@solidjs/web";

import { Page } from "./page.tsx";

export const page = `<!DOCTYPE html>${renderToString(() => <Page />)}`;
