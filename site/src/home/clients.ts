/**
 * The companies and clients in the strip on Home, employers and clients mixed
 * so that neither kind reads as a footnote to the other.
 *
 * Each file is the owner's mark, drawn as a CSS mask in the page's ink: only
 * its shape counts, so a file must have no background. `ratio` is the file's
 * width over its height. `scale` is the height against the strip's unit,
 * chosen by eye: a long wordmark is low, a round mark is tall, and all of
 * them weigh the same.
 */
export type Client = { name: string; src: string; ratio: number; scale: number; text?: string };

export const clients: Client[] = [
  { name: "Volvo Group", src: "/logos/volvo.svg", ratio: 12.88, scale: 0.44 },
  { name: "Asseco Solutions", src: "/logos/asseco.svg", ratio: 9.09, scale: 0.58 },
  { name: "studiobukle", src: "/logos/studiobukle.svg", ratio: 4.52, scale: 1.1 },
  { name: "Deloitte", src: "/logos/deloitte.svg", ratio: 5.35, scale: 0.8 },
  { name: "Ogólnopolska Strefa Talentu", src: "/logos/ost.svg", ratio: 3.375, scale: 1.4 },
  { name: "PZU", src: "/logos/pzu.svg", ratio: 1, scale: 1.55 },
  { name: "Wolters Kluwer", src: "/logos/wk.svg", ratio: 4.73, scale: 1.05 },
  // The client's mark carries no name, so the name is set beside it.
  { name: "Krzysztof Kwiecień", src: "/logos/kwiecien.svg", ratio: 0.683, scale: 1.25, text: "Krzysztof Kwiecień" },
  { name: "Riyad Bank", src: "/logos/riyad.svg", ratio: 3.33, scale: 1.2 },
  // Redrawn as a vector from the 162 px logo on xecta.com.
  { name: "Xecta", src: "/logos/xecta.svg", ratio: 5.59, scale: 0.78 },
];
