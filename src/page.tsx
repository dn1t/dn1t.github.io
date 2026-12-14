import { For } from "solid-js";

import { Grid } from "./components/grid.tsx";
import { IntroTile, ProjectTile, projects } from "./components/tile.tsx";

export function Page() {
  return (
    <Grid count={1 + projects.length} screen>
      <IntroTile />
      <For each={projects}>{(project) => <ProjectTile project={project} />}</For>
    </Grid>
  );
}
