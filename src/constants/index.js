const base = import.meta.env.BASE_URL;

const flavorlists = [
  {
    name: "Mypolithan",
    genre: "Drama · Thriller",
    year: "2023",
    img: "images/f1.jpg",
    rotation: "rotate-[-10deg]",
  },
  {
    name: "Cut Now",
    genre: "Action · Crime",
    year: "2022",
    img: "images/f2.jpg",
    rotation: "rotate-[8deg]",
  },
  {
    name: "Radhika",
    genre: "Romance · Drama",
    year: "2024",
    img: "images/f3.jpg",
    rotation: "rotate-[-6deg]",
  },
  {
    name: "Untitled",
    genre: "Suspense · Mystery",
    year: "2025",
    img: "images/f4.jpg",
    rotation: "rotate-[10deg]",
  },
  {
    name: "The Last Frame",
    genre: "Documentary",
    year: "2023",
    img: "images/f5.jpg",
    rotation: "rotate-[-8deg]",
  },
];

const nutrientLists = [
  { label: "Potassium", amount: "245mg" },
  { label: "Calcium", amount: "500mg" },
  { label: "Vitamin A", amount: "176mcg" },
  { label: "Vitamin D", amount: "5mcg" },
  { label: "Iron", amount: "1mg" },
];

const cards = [
  {
    src: `${base}videos/f1.mp4`,
    rotation: "rotate-z-[-10deg]",
    name: "Madison",
    img: `${base}images/p1.png`,
    translation: "translate-y-[-5%]",
  },
  {
    src: `${base}videos/f2.mp4`,
    rotation: "rotate-z-[4deg]",
    name: "Alexander",
    img: `${base}images/p2.png`,
  },
  {
    src: `${base}videos/f3.mp4`,
    rotation: "rotate-z-[-4deg]",
    name: "Andrew",
    img: `${base}images/p3.png`,
    translation: "translate-y-[-5%]",
  },
  {
    src: `${base}videos/f4.mp4`,
    rotation: "rotate-z-[4deg]",
    name: "Bryan",
    img: `${base}images/p4.png`,
    translation: "translate-y-[5%]",
  },
  {
    src: `${base}videos/f5.mp4`,
    rotation: "rotate-z-[-10deg]",
    name: "Chris",
    img: `${base}images/p5.png`,
  },
  {
    src: `${base}videos/f6.mp4`,
    rotation: "rotate-z-[4deg]",
    name: "Devante",
    img: `${base}images/p6.png`,
    translation: "translate-y-[5%]",
  },
  {
    src: `${base}videos/f7.mp4`,
    rotation: "rotate-z-[-3deg]",
    name: "Melisa",
    img: `${base}images/p7.png`,
    translation: "translate-y-[10%]",
  },
];

const testimonials = [
  {
    text: "I Have Worked With Mayasabha The Past Couple Of Years And Have Purchased 10+ Videos. My Company Is All Across The US And Working With Mayasabha Was Easy.",
    name: "Adam Quel",
    company: "Matrix",
  },
  {
    text: "The sheer cinematic quality they delivered was unmatched. Every frame felt like a premium motion picture. They understood our vision perfectly.",
    name: "Elena Rostova",
    company: "Vanguard Media",
  },
  {
    text: "From post-production to color grading, the attention to detail is insane. We won three industry awards thanks to their final cut.",
    name: "Marcus Thorne",
    company: "Lumiere Studios",
  },
  {
    text: "Mayasabha redefined our brand's visual identity. The turnaround time was incredible given the extremely high production value they provided.",
    name: "Sarah Jenkins",
    company: "Oasis Collective",
  },
];

export { flavorlists, nutrientLists, cards, testimonials };
