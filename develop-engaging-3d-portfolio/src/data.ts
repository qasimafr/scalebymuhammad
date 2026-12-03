import plateFilm from "../public/images/plate-film.jpg";
import plateStreak from "../public/images/plate-streak.jpg";
import plateReel from "../public/images/plate-reel.jpg";
import suiteImg from "../public/images/suite.jpg";

export const SUITE_IMG = suiteImg;
export const FALLBACKS = [plateFilm, plateStreak, plateReel];

export const BRAND = "Work With Muhammad";
export const EMAIL = "ta3943445@gmail.com";
export const PHONE_DISPLAY = "0314 771 7389";
export const PHONE_HREF = "tel:+923147717389";
export const WHATSAPP = "https://wa.me/923147717389";

export type Clip = {
  id: string;
  title: string;
  tag: string;
  tc: string;
  span: string;
};

/** Seven supplied Google Drive videos. */
export const CLIPS: Clip[] = [
  {
    id: "116lKZaP0gDTuR1-bRfK3_0qeANJDFxpv",
    title: "Selected Edit 01",
    tag: "Short-form",
    tc: "00:00:04:12",
    span: "lg:col-span-7",
  },
  {
    id: "1_BdDAk9UPnT-O9llId1ZLI5xJvBdoceQ",
    title: "Selected Edit 02",
    tag: "Long-form",
    tc: "00:00:09:03",
    span: "lg:col-span-5",
  },
  {
    id: "1pidsGs1hJLKjG2jp-TNeV_faNH3OKpHq",
    title: "Selected Edit 03",
    tag: "Motion graphics",
    tc: "00:00:15:21",
    span: "lg:col-span-5",
  },
  {
    id: "1H6wt8lxrLwRidzPDuU-cB-d6qy5BzYmk",
    title: "Selected Edit 04",
    tag: "Brand film",
    tc: "00:00:22:08",
    span: "lg:col-span-7",
  },
  {
    id: "16fnbkZAY5R-HE92-KgZiERXj3yM_Me0k",
    title: "Selected Edit 05",
    tag: "Reels pack",
    tc: "00:00:31:14",
    span: "lg:col-span-4",
  },
  {
    id: "1ALD5eyonLOUUu1Sn77TT_95_zGJTpTbW",
    title: "Selected Edit 06",
    tag: "Product",
    tc: "00:00:38:02",
    span: "lg:col-span-4",
  },
  {
    id: "1yYgfo-CYLA6iWN6TBR8CI1Rvg8EnCCHq",
    title: "Selected Edit 07",
    tag: "Social ad",
    tc: "00:00:46:17",
    span: "lg:col-span-4",
  },
];

export const thumbUrl = (id: string) =>
  `https://drive.google.com/thumbnail?id=${id}&sz=w1200`;
export const previewUrl = (id: string) =>
  `https://drive.google.com/file/d/${id}/preview`;
export const driveUrl = (id: string) =>
  `https://drive.google.com/file/d/${id}/view?usp=drive_link`;

export const SERVICES = [
  {
    n: "01",
    title: "Short-form edits",
    body: "Reels, Shorts and TikTok cut for the first frame — hook in 0.8s, captions burned in, sound design on the beat.",
    meta: "9:16 · 4K · 24–48h",
  },
  {
    n: "02",
    title: "Long-form YouTube",
    body: "Retention edits: pattern interrupts, B-roll coverage, dead-air removal, chapter markers and thumbnail-safe framing.",
    meta: "16:9 · up to 30 min",
  },
  {
    n: "03",
    title: "Motion graphics",
    body: "Titles, lower thirds, logo stings, kinetic typography and simple 2D explainers built to your brand kit.",
    meta: "After Effects",
  },
  {
    n: "04",
    title: "Colour & sound",
    body: "Shot matching, filmic grade, skin-tone protection, loudness normalised to −14 LUFS for streaming.",
    meta: "DaVinci · Fairlight",
  },
];

export const PROCESS = [
  { n: "01", t: "Brief & assets", d: "Footage, references, deadline. A 10-minute call if needed." },
  { n: "02", t: "First cut", d: "A watchable version back to you in 24–72 hours." },
  { n: "03", t: "Revisions", d: "Two rounds of notes, timestamped, turned around fast." },
  { n: "04", t: "Delivery", d: "Master file plus platform exports, captions included." },
];
