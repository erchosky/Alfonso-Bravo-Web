import { home } from "@/content/home";
import { site } from "@/content/site";

/** Portada provisional: un cartel con el programa. Textos en `src/content/home.ts`. */
export default function Home() {
  return (
    <main className="poster">
      <header className="poster-title">
        <p className="poster-status">{home.eyebrow}</p>
        <h1>
          {site.name.split(" ").map((word) => (
            <span key={word}>{word} </span>
          ))}
        </h1>
        <p className="poster-intro">{home.intro}</p>
      </header>

      <ul className="programme">
        {home.sections.map((section) => (
          <li key={section}>
            <span>{section}</span>
            <small>{home.sectionStatus}</small>
          </li>
        ))}
      </ul>
    </main>
  );
}
