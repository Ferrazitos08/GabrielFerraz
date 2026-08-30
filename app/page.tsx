import Intro from "./components/Intro";

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://gabrielferraz.com/#person",
        name: "Gabriel Ferraz",
        url: "https://gabrielferraz.com",
        jobTitle: ["Film Editor", "Editor", "Filmmaker"],
        description:
          "Brazilian film editor and filmmaker working across cinema, music and audiovisual storytelling.",
        sameAs: [
          "https://www.instagram.com/gs.ferraz",
          "https://www.linkedin.com/in/gsferraz/",
          "https://vimeo.com/gabrielferraz",
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://gabrielferraz.com/#website",
        url: "https://gabrielferraz.com",
        name: "Gabriel Ferraz",
        description:
          "Portfolio of Gabriel Ferraz, Brazilian film editor and filmmaker.",
        publisher: {
          "@id": "https://gabrielferraz.com/#person",
        },
      },
    ],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />

      <Intro />
    </main>
  );
}
