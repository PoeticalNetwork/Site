import { site } from "./content";

export default function Home() {
  return (
    <main>
      <h1>{site.name}</h1>
      <h2>{site.headline}</h2>
      {site.paragraphs.map((text) => (
        <p key={text}>{text}</p>
      ))}
      <p>{site.founder}</p>
      <p>
        <a href={site.linkedin}>LinkedIn</a>
      </p>
      <p>
        <a href={`mailto:${site.contact}`}>Contact</a>
      </p>
    </main>
  );
}
