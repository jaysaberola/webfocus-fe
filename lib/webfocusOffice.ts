/** WebFocus Pasig office — shared by public Contact Us and CMS Grapes templates. */
export const WEBFOCUS_OFFICE = {
  company: "WebFocus Solutions, Inc.",
  addressLine:
    "Unit 907-909, Antel Global Corporate Center, Julia Vargas Avenue, Ortigas Center, Pasig City",
  addressLines: [
    "Unit 907-909, Antel Global Corporate Center,",
    "Julia Vargas Avenue, Ortigas Center,",
    "Pasig City, Philippines",
  ],
  phone: "+63 (2) 8706-5796",
  phoneHref: "tel:+63287065796",
  email: "customercare@webfocus.ph",
  hours: "Monday – Friday, 8:00 AM – 5:00 PM (Philippine Standard Time)",
  hoursShort: "Mon–Fri, 8:00 AM – 5:00 PM (PHT)",
  mapQuery: "Antel+Global+Corporate+Center+Julia+Vargas+Avenue+Ortigas+Center+Pasig+City",
  mapDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Antel+Global+Corporate+Center+Julia+Vargas+Avenue+Ortigas+Center+Pasig+City",
} as const;

export function buildWebfocusMapEmbedHtml(options?: {
  height?: number | string;
  borderRadius?: string;
  title?: string;
}): string {
  const height = options?.height ?? "100%";
  const minHeight = typeof options?.height === "number" ? `${options.height}px` : "280px";
  const borderRadius = options?.borderRadius ?? "16px";
  const title = options?.title ?? "WebFocus office location";
  const src = `https://www.google.com/maps?q=${WEBFOCUS_OFFICE.mapQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return `<iframe
  title="${title}"
  src="${src}"
  loading="lazy"
  referrerpolicy="no-referrer-when-downgrade"
  style="display:block;width:100%;height:${typeof height === "number" ? `${height}px` : height};min-height:${minHeight};border:0;border-radius:${borderRadius};"
></iframe>`;
}