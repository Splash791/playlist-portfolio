export interface PlaylistMeta {
  slug: "about" | "projects" | "experience" | "skills" | "travel";
  title: string;
  description: string;
  coverImage: string;
  size: "lg" | "md";
}

export const PLAYLISTS: PlaylistMeta[] = [
  { slug: "about", title: "About Me", description: "The short version of who I am.", coverImage: "", size: "md" },
  { slug: "projects", title: "Projects", description: "Things I've built.", coverImage: "", size: "md" },
  { slug: "experience", title: "Experience", description: "Where I've worked.", coverImage: "", size: "md" },
  { slug: "skills", title: "Skills", description: "What I work with.", coverImage: "", size: "md" },
  { slug: "travel", title: "On the Road", description: "Places I've been.", coverImage: "", size: "lg" },
];
