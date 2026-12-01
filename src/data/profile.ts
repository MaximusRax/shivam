import type { Profile } from "../types";

/**
 * Personal content lives here.
 * Replace the bracketed placeholders with your own details.
 * To show a portrait, add your image to /public/images and set `portrait.src`.
 */
export const profile: Profile = {
  name: "SHIVAM GAUTAM",
  initials: "SG",
  role: "Biology enthusiast × Gamer",
  tagline: "Exploring Life. Playing Beyond Limits.",
  heroSupport:
    "Curious about the science of life, fascinated by the digital worlds we create.",
  intro:
    "I'm SHIVAM GAUTAM — a curious learner moving between biological systems and interactive worlds.",
  bio: [
    "I'm a biology enthusiast and lifelong gamer who likes asking how things work — from the machinery inside a cell to the systems that make a game feel alive.",
    "This space is where those two worlds meet: notes from science, experiments in technology, and the games that keep me curious.",
  ],
  location: "UP",
  email: "sgautam89648@gmail.com",
  currentExploration: "molecular biology, games and the space between them",
  portrait: {
    src: "/images/profile.jpeg",
    alt: "Portrait of Shivam Gautam",
    initials: "SG",
    position: "center",
  },
  traits: [
    { label: "Biology enthusiast", icon: "dna" },
    { label: "Gamer", icon: "gamepad" },
    { label: "Curious learner", icon: "sparkles" },
    { label: "Technology enthusiast", icon: "cpu" },
  ],
};
