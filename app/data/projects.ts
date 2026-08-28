export interface Project {
  title: string;
  slug: string;

  // Vídeo local usado no hover da página Works
  video: string;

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

  roles: string[];
  client: string;
  description: string;

  gallery: string[];
}

export const projects: Project[] = [
  {
    title: "PUSSYCAT DOLLS",
    slug: "pussycat-dolls",

    video: "/reel/intro 00.mp4",

    videoProvider: "vimeo",
    videoId: "1218336208",

    published: true,

    thumbnail: "/thumbs/thumb 00.jpg",
    poster: "/thumbs/thumb 00.jpg",

    year: "2026",
    duration: "",
    category: "Teaser",

    roles: ["Editing"],
    client: "Pussycat Dolls",

    description: "Pussycat Dolls Teaser Brasil.",

    gallery: [],
  },

  {
    title: "LINIKER",
    slug: "liniker",

    video: "/reel/intro.mp4",

    videoProvider: "vimeo",
    videoId: "1218342267",

    published: true,

    thumbnail: "/thumbs/thumb 1.jpg",
    poster: "/thumbs/thumb 1.jpg",

    year: "2025",
    duration: "04:12",
    category: "Music Video",

    roles: ["Editing"],
    client: "Liniker",

    description:
      "Music video edited for Brazilian artist Liniker.",

    gallery: [
      "/frames/liniker/01.jpg",
      "/frames/liniker/02.jpg",
      "/frames/liniker/03.jpg",
    ],
  },

  {
    title: "EMICIDA",
    slug: "emicida",

    video: "/reel/intro 2.mp4",

    videoProvider: "youtube",
    videoId: "dIJ1sV8yJj4",

    published: true,

    thumbnail: "/thumbs/thumb 2.jpg",
    poster: "/thumbs/thumb 2.jpg",

    year: "2026",
    duration: "",
    category: "Mini Documentary",

    roles: ["Editing"],
    client: "Emicida",

    description: "Mini documentary edited for Emicida.",

    gallery: [
      "/frames/emicida/01.jpg",
      "/frames/emicida/02.jpg",
      "/frames/emicida/03.jpg",
    ],
  },

  {
    title: "LÉO FOGUETE",
    slug: "leo-foguete",

    video: "/reel/intro 3.mp4",

    videoProvider: "vimeo",
    videoId: "1218561922",

    published: true,

    thumbnail: "/thumbs/thumb 3.jpg",
    poster: "/thumbs/thumb 3.jpg",

    year: "2026",
    duration: "",
    category: "Music Video",

    roles: ["Editing"],
    client: "Léo Foguete",

    description:
      "Music video edited for Brazilian artist Léo Foguete.",

    gallery: [
      "/frames/leo-foguete/01.jpg",
      "/frames/leo-foguete/02.jpg",
      "/frames/leo-foguete/03.jpg",
    ],
  },

  {
    title: "NUBANK",
    slug: "nubank",

    video: "/reel/intro 4.mp4",

    videoProvider: "vimeo",
    videoId: "1218559658",

    published: true,

    thumbnail: "/thumbs/thumb 4.jpg",
    poster: "/thumbs/thumb 4.jpg",

    year: "2025",
    duration: "18 min",
    category: "Branded Content",

    roles: ["Editing", "Cinematography"],
    client: "Nubank",

    description: "Branded content project.",

    gallery: [
      "/frames/passos/01.jpg",
      "/frames/passos/02.jpg",
      "/frames/passos/03.jpg",
    ],
  },

  {
    title: "PASSOS RETUMBANTES",
    slug: "passos-retumbantes",

    video: "/reel/intro 5.mp4",

    videoProvider: "vimeo",
    videoId: "000000000",

    published: false,

    thumbnail: "/thumbs/thumb 5.jpg",
    poster: "/posters/passos-retumbantes.jpg",

    year: "2025",
    duration: "03:40",
    category: "Documentary",

    roles: ["Editing"],
    client: "Travessia Filmes",

    description: "Documentary project.",

    gallery: [
      "/frames/passos/PASSOS01.jpg",
      "/frames/passos/PASSOS02.jpg",
      "/frames/passos/PASSOS03.jpg",
    ],
  },

  {
    title: "AS QUEER AS FASHÍON",
    slug: "as-queer-as-fashion",

    video: "/reel/intro 6.mp4",

    videoProvider: "vimeo",
    videoId: "000000000",

    published: false,

    thumbnail: "/thumbs/thumb 6.jpg",
    poster: "/posters/as-queer-as-fashion.jpg",

    year: "2026",
    duration: "04:02",
    category: "Fashion Film",

    roles: ["Editing"],
    client: "Joanne Labixa & Xbagunça",

    description: "Fashion film.",

    gallery: [
      "/frames/joanne/AQAF01.jpg",
      "/frames/joanne/AQAF02.jpg",
      "/frames/joanne/AQAF03.jpg",
    ],
  },

  {
    title: "O ESPAÇO É O LUGAR",
    slug: "o-espaco-e-o-lugar",

    video: "/reel/intro 7.mp4",

    videoProvider: "vimeo",
    videoId: "000000000",

    published: false,

    thumbnail: "/thumbs/thumb 7.jpg",
    poster: "/posters/o-espaco-e-o-lugar.jpg",

    year: "2026",
    duration: "03:55",
    category: "Short Film",

    roles: ["Editing"],
    client: "OASIS - Produtora",

    description: "Short fiction film.",

    gallery: [
      "/frames/O ESPACO/OEEOL01.jpg",
      "/frames/O ESPACO/OEEOL02.jpg",
      "/frames/O ESPACO/OEEOL03.jpg",
    ],
  },

  {
    title: "DAZARANHA",
    slug: "dazaranha",

    video: "/reel/intro 8.mp4",

    videoProvider: "youtube",
    videoId: "Us1a6Gcjz9A",

    published: true,

    thumbnail: "/thumbs/thumb 8.jpg",
    poster: "/thumbs/thumb 8.jpg",

    year: "2025",
    duration: "05:00",
    category: "Music Video",

    roles: ["Direction", "Editing"],
    client: "Personal",

    description: "Experimental personal film.",

    gallery: [
      "/frames/personal/01.jpg",
      "/frames/personal/02.jpg",
      "/frames/personal/03.jpg",
    ],
  },
];
