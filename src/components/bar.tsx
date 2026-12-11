import { For } from "solid-js";

const links = [
  { label: "Email", value: "me@tica.fun", href: "mailto:me@tica.fun" },
  { label: "GitHub", value: "@dn1t", href: "https://github.com/dn1t" },
  { label: "Instagram", value: "@dnlt.ek", href: "https://www.instagram.com/dnlt.ek" },
];

export function Bar() {
  return (
    <header class="bar">
      <a href="/">© {new Date().getFullYear()} David Lee</a>
      <nav>
        <ul>
          <For each={links}>
            {(link) => {
              return (
                <li>
                  <a href={link.href} target="_blank" rel="noopener noreferrer">
                    {link.label}
                    <span class="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              );
            }}
          </For>
        </ul>
      </nav>
    </header>
  );
}
