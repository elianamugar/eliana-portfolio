
import {
  posterImages,
  posterMetadata as rawPosterMetadata,
} from "./posterProjects.js";

type Poster = {
  slug: string;
  image: string;
  title: string;
  date?: string;
  description?: string;
};

const posterMetadata = rawPosterMetadata as Record<
  string,
  {
    title?: string;
    date?: string;
    description?: string;
  }
>;

const existingPosters: Poster[] = [
  {
    slug: "antidote",
    image: "ANIDOTE+MOVIE+POSTER_EDIT_vertical+(1) copy.png",
    title: "Antidote",
    date: "2022-10",
  },
  {
    slug: "abc",
    image: "ABC_Poster_copy.webp",
    title: "ABC",
    date: "2024-06",
  },
  {
    slug: "at what cost",
    image: "AWC_Poster_004.webp",
    title: "At What Cost",
    date: "2023-11",
  },
  {
    slug: "day of judgment",
    image: "DayOfJudgement_MoviePoster11x14.webp",
    title: "Day of Judgment",
    date: "2023-03",
  },
  {
    slug: "heartbeat by heartbeat",
    image: "HbH_Poster_3.webp",
    title: "Heartbeat by Heartbeat",
    date: "2023-11",
  },
  {
    slug: "teddys day off",
    image: "TeddysDayOff_MoviePoster11x14_Black.png",
    title: "Teddy's Day Off",
    date: "2022-12",
  },
  {
    slug: "dollhouse",
    image: "Dollhouse_Poster_2 copy-01.png",
    title: "Dollhouse",
    date: "2022-12",
  },
  {
    slug: "antidote alt",
    image: "Antidote_Poster_02-01.png",
    title: "Antidote Alternative Poster",
    date: "2022-10",
  },
];

function formatPosterTitle(filename: string): string {
  return filename
    .replace(/\.[^.]+$/, "")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ")
    .replace(/\bposter\b/gi, "")
    .replace(/\bcopy\b/gi, "")
    .replace(/\s+\d+$/, "")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b[a-z]/g, (letter) => letter.toUpperCase());
}

const existingImages = new Set(
  existingPosters.map((poster) => poster.image)
);

const discoveredImages = new Set(posterImages);

const preservedPosters: Poster[] = existingPosters
  .filter((poster) => discoveredImages.has(poster.image))
  .map((poster) => ({
    ...poster,
    ...posterMetadata[poster.image],
  }));

const newPosters: Poster[] = posterImages
  .filter((image: string) => !existingImages.has(image))
  .map((image: string) => ({
    slug: image.replace(/\.[^.]+$/, ""),
    image,
    title: formatPosterTitle(image),
    ...posterMetadata[image],
  }));

newPosters.sort(
  (a, b) =>
    (b.date || "").localeCompare(a.date || "") ||
    a.title.localeCompare(b.title)
);

export const posters: Poster[] = [
  ...newPosters,
  ...preservedPosters,
];
