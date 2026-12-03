export type Book = {
  slug: string;
  title: string;
  author: string;
  category: string;
  copies: number;
  image: string;
  description: string;
};

export const books: Book[] = [
  {
    slug: "the-pinewood-almanac",
    title: "The Pinewood Almanac",
    author: "Clara Vance",
    category: "Fiction",
    copies: 3,
    image: "/assets/Books/01_The_Pinewood_Almanac.jpg",
    description:
      "A quiet, luminous novel following a seasonal caretaker who discovers a century-old ledger tucked inside a cedar cabin in the Pacific Northwest. Each chapter traces the letters, sketches, and small kindnesses left behind by winter visitors.",
  },
  {
    slug: "mapping-the-night-sky",
    title: "Mapping the Night Sky",
    author: "Dr. Aris Thorne",
    category: "Science",
    copies: 2,
    image: "/assets/Books/02_Mapping_the_Night_Sky.jpg",
    description:
      "A curious guide to the constellations and the people who first charted them. Follow a young observatory researcher as a trail of old star maps reveals how the night sky connects generations of explorers.",
  },
  {
    slug: "stones-of-the-mediterranean",
    title: "Stones of the Mediterranean",
    author: "Elena Conti",
    category: "History",
    copies: 4,
    image: "/assets/Books/03_Stones_of_the_Mediterranean.jpg",
    description:
      "Through coastal ruins, family archives, and weathered harbor walls, historian Elena Conti uncovers the everyday lives that shaped Mediterranean cities across centuries of trade and change.",
  },
  {
    slug: "the-fox-and-the-brass-lantern",
    title: "The Fox and the Brass Lantern",
    author: "Oliver Reed",
    category: "Kids",
    copies: 5,
    image: "/assets/Books/04_The_Fox_and_the_Brass_Lantern.jpg",
    description:
      "When a curious fox finds a lantern glowing at the edge of the woods, a moonlit journey begins. A warm adventure about courage, unlikely friends, and finding your way home.",
  },
  {
    slug: "notes-of-a-field-botanist",
    title: "Notes of a Field Botanist",
    author: "Hannah Park",
    category: "Science",
    copies: 1,
    image: "/assets/Books/05_Notes_of_a_Field_Botanist.jpg",
    description:
      "Part field journal, part invitation to look closer, these notes follow botanist Hannah Park through changing seasons as she records the resilient plants growing in overlooked places.",
  },
  {
    slug: "harbor-light-letters",
    title: "Harbor Light Letters",
    author: "Julian Mercer",
    category: "Fiction",
    copies: 2,
    image: "/assets/Books/06_Harbor_Light_Letters.jpg",
    description:
      "A packet of unsent letters found in a seaside bookshop brings two neighboring families together. Julian Mercer's tender novel explores second chances, old promises, and the pull of home.",
  },
  {
    slug: "the-quiet-windowsill",
    title: "The Quiet Windowsill",
    author: "Nia Reid",
    category: "Fiction",
    copies: 3,
    image: "/assets/Books/The_Quiet_Windowsill.jpg",
    description:
      "A small city apartment becomes a refuge as a grieving illustrator tends the plants left by a former tenant. With every new leaf, an unexpected friendship takes root across the courtyard.",
  },
  {
    slug: "passages-of-the-old-rail",
    title: "Passages of the Old Rail",
    author: "Felix Hart",
    category: "History",
    copies: 2,
    image: "/assets/Books/Passages_of_the_Old_Rail.jpg",
    description:
      "Felix Hart retraces an abandoned railway through mountain towns and forgotten stations, piecing together the workers' stories and local histories carried along its tracks.",
  },
  {
    slug: "letters-under-the-dome",
    title: "Letters Under the Dome",
    author: "Mira Vale",
    category: "Science",
    copies: 1,
    image: "/assets/Books/Letters_Under_the_Dome.jpg",
    description:
      "Inside a remote planetarium, a student discovers a collection of letters exchanged by astronomers decades apart. Their observations turn a research project into a fresh look at wonder and discovery.",
  },
];
