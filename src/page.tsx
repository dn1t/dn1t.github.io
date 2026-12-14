import { For } from "solid-js";

import { Grid } from "./components/grid.tsx";
import { IntroTile, ProjectTile } from "./components/tile.tsx";
import { projects } from "./data/stars.ts";

export function Page() {
  return (
    <Grid count={1 + projects.length} screen>
      <IntroTile />
      <For each={projects}>{(project) => <ProjectTile project={project} />}</For>
    </Grid>
  );
}
