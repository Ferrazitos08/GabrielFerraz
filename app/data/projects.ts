export interface Project {
  title: string;
  slug: string;

  // Vídeos locais do reel da home e do hover da página Works
  // (H.264, sem áudio). 1080p para desktop, 720p para celular.
  video: string;
  videoMobile: string;

  // Primeiro frame do vídeo, mostrado enquanto ele carrega
  videoPoster: string;

  // Plataforma e ID do vídeo que será aberto no player fullscreen
  videoProvider: "vimeo" | "youtube";
  videoId: string;

  published: boolean;

  // Imagem usada na página Works
  thumbnail: string;

  // Imagem de capa usada dentro da página individual do projeto
  poster: string;

  year: string;
  duration: string;
  category: string;

  // Funções do Gabriel no projeto, "Editor" sempre primeiro
  roles: string[];
  client: string;
  description: string;

  gallery: string[];

  // Texto maior sobre o filme, mostrado na página do projeto
  synopsis: string;

  // Ficha técnica completa do filme
  credits: Credit[];

  // Cena / trecho do filme para projetos sem vídeo público
  // (ex.: "/scenes/01_passos-retumbantes.mp4"). Enquanto não
  // existir, a página mostra o clipe do reel no lugar.
  scene?: string;
}

export interface Credit {
  role: string;
  name: string;
}

// PROTÓTIPO: textos provisórios até chegarem as informações reais
const XXX_SYNOPSIS =
  "XXX XXX XXX XXX XXX XXX XXX XXX XXX XXX XXX XXX XXX XXX XXX XXX XXX XXX XXX XXX XXX XXX XXX XXX XXX XXX XXX XXX XXX XXX XXX XXX.";

const XXX_CREDITS: Credit[] = [
  { role: "Director", name: "XXX" },
  { role: "Production Company", name: "XXX" },
  { role: "Executive Producer", name: "XXX" },
  { role: "Director of Photography", name: "XXX" },
  { role: "Editor", name: "Gabriel Ferraz" },
  { role: "Colorist", name: "XXX" },
  { role: "Sound Design", name: "XXX" },
  { role: "Music", name: "XXX" },
];

export const projects: Project[] = [
  {
    title: "PUSSYCAT DOLLS",
    slug: "pussycat-dolls",

    video: "/reel/01_pussycat-dolls_1080.mp4",
    videoMobile: "/reel/01_pussycat-dolls_720.mp4",
    videoPoster: "/reel/posters/01_pussycat-dolls.jpg",

    videoProvider: "vimeo",
    videoId: "1218336208",

    published: true,

    thumbnail: "/thumbs/thumb 00.jpg",
    poster: "/thumbs/thumb 00.jpg",

    year: "2026",
    duration: "",
    category: "Teaser",

    roles: ["Editor", "Creative Director", "Writer"],
    client: "Pussycat Dolls",

    description: "Teaser for the Pussycat Dolls concert in Brazil.",

    gallery: [
      "/frames/pussycat-dolls/01.jpg",
      "/frames/pussycat-dolls/02.jpg",
      "/frames/pussycat-dolls/03.jpg",
    ],

    synopsis:
      "Teaser created by B+ca and 30e for the Pussycat Dolls concert in Brazil, starring Eduarda Krauskoph. Creative direction, script and edit by Gabriel Ferraz.",
    credits: [
      { role: "Created by", name: "B+ca & 30e" },
      { role: "Production & Post-Production", name: "B+ca" },
      { role: "Starring", name: "Eduarda Krauskoph" },
      { role: "Creative Director & Writer", name: "Gabriel Ferraz" },
      { role: "Editor", name: "Gabriel Ferraz" },
      { role: "Audiovisual Coordinator", name: "Naomi Kikuchi" },
      { role: "Post-Production Coordinator", name: "Du Ronald" },
      { role: "Producers", name: "Natalia Folgosi & Pedro Mariotto" },
      { role: "Camera Operator", name: "Cauê Tarnowski" },
      { role: "Sound Editors", name: "Gabriel Ferraz & Rafael Themes" },
      { role: "Mix & Sound Finishing", name: "Rafael Themes" },
      { role: "Colorists", name: "Du Ronald & Gabriel Ferraz" },
      { role: "Music Production", name: "Rafael Themes" },
    ],
  },

  {
    title: "LINIKER",
    slug: "liniker",

    video: "/reel/01_liniker_1080.mp4",
    videoMobile: "/reel/01_liniker_720.mp4",
    videoPoster: "/reel/posters/01_liniker.jpg",

    videoProvider: "vimeo",
    videoId: "1218342267",

    published: true,

    thumbnail: "/thumbs/thumb 1.jpg",
    poster: "/thumbs/thumb 1.jpg",

    year: "2025",
    duration: "04:12",
    category: "Launch Film",

    roles: ["Editor"],
    client: "Liniker",

    description:
      "Film for the launch of the new vinyl edition of Liniker's album CAJU.",

    gallery: [
      "/frames/liniker/01.jpg",
      "/frames/liniker/02.jpg",
      "/frames/liniker/03.jpg",
    ],

    synopsis:
      "A film made for the launch of the new vinyl edition of CAJU, Liniker's album. A challenging piece, edited with a lot of sensitivity and care.",
    credits: [
      { role: "Production Company", name: "B+ca" },
      { role: "Executive Direction", name: "Bruno Trindade & Carol Steinhorst" },
      { role: "Account", name: "Tais Moura" },
      { role: "Editing & Finishing", name: "Gabriel Ferraz" },
      { role: "Post-Production Supervisor", name: "Henrique Mayworm" },
      { role: "Post-Production Assistant", name: "Danilo Sodré" },
    ],
  },

  {
    title: "EMICIDA",
    slug: "emicida",

    video: "/reel/01_emicida_1080.mp4",
    videoMobile: "/reel/01_emicida_720.mp4",
    videoPoster: "/reel/posters/01_emicida.jpg",

    videoProvider: "youtube",
    videoId: "dIJ1sV8yJj4",

    published: true,

    thumbnail: "/thumbs/thumb 2.jpg",
    poster: "/thumbs/thumb 2.jpg",

    year: "2026",
    duration: "",
    category: "Mini Documentary",

    roles: ["Editor"],
    client: "Emicida",

    description: "Mini documentary edited for Emicida.",

    gallery: [
      "/frames/emicida/01.jpg",
      "/frames/emicida/02.jpg",
      "/frames/emicida/03.jpg",
    ],

    synopsis:
      "Mini doc “Us Memo Preto Zica” – Ep. 1, following the recording and construction of “Us memo preto zica”, track 9 of Emicida's album Emicida Racional VL 2 – Mesmas Cores & Mesmos Valores.",
    credits: XXX_CREDITS,
  },

  {
    title: "LÉO FOGUETE",
    slug: "leo-foguete",

    video: "/reel/01_leo-foguete_1080.mp4",
    videoMobile: "/reel/01_leo-foguete_720.mp4",
    videoPoster: "/reel/posters/01_leo-foguete.jpg",

    videoProvider: "vimeo",
    videoId: "1218561922",

    published: true,

    thumbnail: "/thumbs/thumb 3.jpg",
    poster: "/thumbs/thumb 3.jpg",

    year: "2026",
    duration: "",
    category: "Visualizer",

    roles: ["Editor"],
    client: "Léo Foguete",

    description:
      "Visualizer for “Deixo”, by Léo Foguete.",

    gallery: [
      "/frames/leo-foguete/01.jpg",
      "/frames/leo-foguete/02.jpg",
      "/frames/leo-foguete/03.jpg",
    ],

    synopsis:
      "Visualizer for “Deixo”, Léo Foguete's new release, produced by B+ca.",
    credits: [
      { role: "Production Company", name: "B+ca" },
      { role: "Executive Direction", name: "Bruno Trindade & Carol Steinhorst" },
      { role: "Director", name: "Pedro Millás" },
      { role: "Motion", name: "@leolucaz" },
      { role: "Editor", name: "Gabriel Ferraz" },
      { role: "Color Grading", name: "Du Ronald" },
      { role: "Post-Production Coordinator", name: "Du Ronald" },
      { role: "Post-Production Assistant", name: "Danilo Sodré" },
    ],
  },

  {
    title: "NUBANK",
    slug: "nubank",

    video: "/reel/01_nubank_1080.mp4",
    videoMobile: "/reel/01_nubank_720.mp4",
    videoPoster: "/reel/posters/01_nubank.jpg",

    videoProvider: "vimeo",
    videoId: "1218559658",

    published: true,

    thumbnail: "/thumbs/thumb 4.jpg",
    poster: "/thumbs/thumb 4.jpg",

    year: "2025",
    duration: "18 min",
    category: "Branded Content",

    roles: ["Assistant Editor", "Online Editor"],
    client: "Nubank",

    description: "“Ofertas Sinceras”, Nubank campaign starring Manu Gavassi.",

    gallery: [
      "/frames/nubank/01.jpg",
      "/frames/nubank/02.jpg",
      "/frames/nubank/03.jpg",
    ],

    synopsis:
      "“Ofertas Sinceras”, a Nubank campaign starring Manu Gavassi, directed by Bia Pinho for Don't Touch My Soda.",
    credits: [
      { role: "Client", name: "Nubank" },
      { role: "Production Company", name: "Don't Touch My Soda" },
      { role: "Director", name: "Bia Pinho" },
      { role: "Starring", name: "Manu Gavassi" },
      { role: "Executive Producer", name: "Michelle Lutfy" },
      { role: "Director of Photography", name: "Caio Humb" },
      { role: "Editor", name: "Lucas Cainã" },
      { role: "Online", name: "Lucas Cainã & Gabriel Ferraz" },
      { role: "Post-Production", name: "Voodoo.House" },
      { role: "Color Grading", name: "Clandestino" },
      { role: "Colorists", name: "Alexandre Cristófaro & João Paulo Geraldo" },
      { role: "Audio", name: "Pé Grande Pro" },
    ],
  },

  {
    title: "PASSOS RETUMBANTES",
    slug: "passos-retumbantes",

    video: "/reel/01_passos-retumbantes_1080.mp4",
    videoMobile: "/reel/01_passos-retumbantes_720.mp4",
    videoPoster: "/reel/posters/01_passos-retumbantes.jpg",

    videoProvider: "vimeo",
    videoId: "000000000",

    published: false,

    thumbnail: "/thumbs/thumb 5.jpg",
    poster: "/posters/passos-retumbantes.jpg",

    year: "2025",
    duration: "03:40",
    category: "Documentary",

    roles: ["Editor", "Director of Photography", "Colorist"],
    client: "Travessia Filmes",

    description: "Film by Travessia Filmes, shot in Cachoeira, Bahia.",

    gallery: [
      "/frames/Passos/PASSOS01.jpg",
      "/frames/Passos/PASSOS02.jpg",
      "/frames/Passos/PASSOS03.jpg",
    ],

    synopsis:
      "A sensitive portrait of the city of Cachoeira, Bahia, directed by @allmaia for Travessia Filmes. Gabriel was the director of photography and also edited, color graded and finished the film. More at passosretumbantes.com.br",
    credits: [
      { role: "Production Company", name: "Travessia Filmes" },
      { role: "Starring", name: "Mariana Andrade & Ndembu Tandala" },
      { role: "Director", name: "@allmaia" },
      { role: "Assistant Director", name: "@lanebitencourt" },
      { role: "Producer", name: "@ladraodedados" },
      { role: "Assistant Producer", name: "@iraiibarbosa" },
      { role: "Executive Producer", name: "@whylucaz" },
      { role: "Director of Photography", name: "Gabriel Ferraz" },
      { role: "1st AC & Camera Operator", name: "@saulocine" },
      { role: "Lighting", name: "@diegosilva_fotografia64" },
      { role: "Art Director", name: "@joaopgmrs" },
      { role: "Art Assistant", name: "@viniciusconsi" },
      { role: "Sound Director", name: "@otavioconceicao_" },
      { role: "Sound Assistant", name: "@rbk.francis" },
      { role: "Stills", name: "@ca.mil.las & @moracasaes" },
      { role: "Editor", name: "Gabriel Ferraz" },
      { role: "Colorist", name: "Gabriel Ferraz" },
      { role: "Finishing", name: "Gabriel Ferraz" },
      { role: "Sound Mix", name: "@carhenric" },
      { role: "Motion", name: "@taylon.protasio" },
    ],
  },

  {
    title: "AS QUEER AS FASHÍON",
    slug: "as-queer-as-fashion",

    video: "/reel/01_as-queer-as-fashion_1080.mp4",
    videoMobile: "/reel/01_as-queer-as-fashion_720.mp4",
    videoPoster: "/reel/posters/01_as-queer-as-fashion.jpg",

    videoProvider: "vimeo",
    videoId: "000000000",

    published: false,

    thumbnail: "/thumbs/thumb 6.jpg",
    poster: "/posters/as-queer-as-fashion.jpg",

    year: "2026",
    duration: "04:02",
    category: "Fashion Film",

    roles: ["Editor", "Online Editor", "Colorist"],
    client: "Joanne Labixa & Xbagunça",

    description: "Fashion film.",

    gallery: [
      "/frames/Joanne/AQAF01.jpg",
      "/frames/Joanne/AQAF02.jpg",
      "/frames/Joanne/AQAF03.jpg",
    ],

    synopsis: XXX_SYNOPSIS,
    credits: XXX_CREDITS,
  },

  {
    title: "O ESPAÇO É O LUGAR",
    slug: "o-espaco-e-o-lugar",

    video: "/reel/01_o-espaco-e-o-lugar_1080.mp4",
    videoMobile: "/reel/01_o-espaco-e-o-lugar_720.mp4",
    videoPoster: "/reel/posters/01_o-espaco-e-o-lugar.jpg",

    videoProvider: "vimeo",
    videoId: "000000000",

    published: false,

    thumbnail: "/thumbs/thumb 7.jpg",
    poster: "/posters/o-espaco-e-o-lugar.jpg",

    year: "2026",
    duration: "03:55",
    category: "Short Film",

    roles: ["Editor", "Online Editor", "Colorist"],
    client: "OASIS - Produtora",

    description: "Short fiction film.",

    gallery: [
      "/frames/O ESPACO/OEEOL01.jpg",
      "/frames/O ESPACO/OEEOL02.jpg",
      "/frames/O ESPACO/OEEOL03.jpg",
    ],

    synopsis: XXX_SYNOPSIS,
    credits: XXX_CREDITS,
  },

  {
    title: "DAZARANHA",
    slug: "dazaranha",

    video: "/reel/01_dazaranha_1080.mp4",
    videoMobile: "/reel/01_dazaranha_720.mp4",
    videoPoster: "/reel/posters/01_dazaranha.jpg",

    videoProvider: "youtube",
    videoId: "Us1a6Gcjz9A",

    published: true,

    thumbnail: "/thumbs/thumb 8.jpg",
    poster: "/thumbs/thumb 8.jpg",

    year: "2025",
    duration: "05:00",
    category: "Visualizer",

    roles: ["Editor"],
    client: "Dazaranha",

    description: "Visualizer for “Tambores”, from Dazaranha's album Entre Cantos.",

    gallery: [
      "/frames/dazaranha/01.jpg",
      "/frames/dazaranha/02.jpg",
      "/frames/dazaranha/03.jpg",
    ],

    synopsis:
      "“Tambores” is one of 12 visualizers made by B+ca for Dazaranha's album Entre Cantos.",
    credits: [
      { role: "Production Company", name: "B+ca" },
      { role: "Executive Direction", name: "Bruno Trindade & Carol Steinhorst" },
      { role: "Director", name: "Pedro Millás" },
      { role: "Director of Photography", name: "Felipe Lima" },
      { role: "Account", name: "Tais Moura" },
      { role: "Production", name: "Aline Cosentino & Carol Garcia" },
      { role: "Art Director", name: "Chiara Gomes" },
      { role: "Art", name: "Guilherme Lima & Luiz Maia" },
      { role: "Mobile Content", name: "Diana Bado" },
      { role: "General Assistant", name: "Paula Chiodo" },
      { role: "Post-Production Supervisor", name: "Henrique Mayworm" },
      { role: "Post-Production Assistant", name: "Danilo Sodré" },
      { role: "Editing & Finishing", name: "Gabriel Ferraz, Henrique Mayworm & Beatriz Brassi" },
      { role: "Music Producer", name: "Carlos Trilha" },
    ],
  },
];

/*
 * Funções do Gabriel em cada projeto, como aparecem nos cards,
 * no player e na página do projeto. Escreva sempre "Editor"
 * primeiro. Ex.: ["Editor", "Creative Director", "Writer"]
 * → "Editor, Creative Director & Writer"
 */
export function roleLabel(project: Project): string {
  const roles = project.roles;

  if (roles.length <= 1) return roles.join("");

  return `${roles.slice(0, -1).join(", ")} & ${roles.at(-1)}`;
}

// Projetos com vídeo público, na ordem da página Works.
// São os que abrem no player e entram no "anterior / próximo".
export const publishedProjects = projects.filter(
  (project) => project.published
);

export function findPublished(slug: string) {
  return publishedProjects.find(
    (project) => project.slug === slug
  );
}

export function adjacentPublished(project: Project) {
  const index = publishedProjects.indexOf(project);
  const total = publishedProjects.length;

  return {
    previous:
      publishedProjects[(index - 1 + total) % total],
    next: publishedProjects[(index + 1) % total],
  };
}
