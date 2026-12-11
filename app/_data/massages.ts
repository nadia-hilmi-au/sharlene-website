export type MassageService = {
  id: string;
  name: string;
  duration: string;
  price: string;
  description: string;
  image: string;
  imageAlt: string;
};

export const massageServices: MassageService[] = [
  {
    id: "relaxant",
    name: "Relaxation Massage",
    duration: "60 minutes",
    price: "A$110",
    description:
      "Slow, flowing strokes create a calming pause from the pace of everyday life.",
    image: "/massage-hero.jpg",
    imageAlt: "An oil massage in a calm, light-filled room",
  },
  {
    id: "californien",
    name: "Californian Massage",
    duration: "75 minutes",
    price: "A$135",
    description:
      "Long, flowing movements tailored to your comfort and preferences.",
    image: "/massage-room.jpg",
    imageAlt: "Fresh towels and flowers in a calm treatment room",
  },
  {
    id: "pierres-chaudes",
    name: "Hot Stone Massage",
    duration: "75 minutes",
    price: "A$145",
    description:
      "A cosy treatment combining massage techniques with the gentle warmth of heated stones.",
    image: "/massage-detail.jpg",
    imageAlt: "Heated stones used during a relaxing massage",
  },
  {
    id: "dos-nuque",
    name: "Back & Neck Massage",
    duration: "30 minutes",
    price: "A$65",
    description:
      "Focused time for your back and neck, with pressure adjusted to your preference.",
    image: "/massage-hero.jpg",
    imageAlt: "An oil massage being prepared in a peaceful setting",
  },
];
