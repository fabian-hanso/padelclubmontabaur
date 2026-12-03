export const PLAYTOMIC_URL = "https://playtomic.com/clubs/padel-club-montabaur";
export const INSTAGRAM_URL = "https://www.instagram.com/padelclub.montabaur/";
export const MAIL_INFO = "info@padelclubmontabaur.com";
export const MAIL_SPONSORING = "sponsoring@padelclubmontabaur.com";
export const ADDRESS = "Weserstr. 4, 56410 Montabaur";
export const ROUTE_URL =
  "https://www.google.com/maps/dir/?api=1&destination=" +
  encodeURIComponent("Padel Club Montabaur, Weserstr. 4, 56410 Montabaur");
export const NEWSLETTER_URL =
  "https://52f59d37.sibforms.com/v2/serve/MUIFAKrBJBlo4dLJPkbhi9cLJ4nseR7l8ALlrtdPC9nEs1NqtKt5aeEYZLk7N6coCDsENnx40uCtpOI2K3rDVTrHtdZF-4FrbDymaFfyzhdxgV8NYhVfuBhDO6oVBUQ2_W1vhfzbW1aK1eMkzlOk8Dp_oP5nwwqtKqhAsWkXS5Z9W393ASF2TxLWtUIZY3LuYdPSlx9SN0Gk5N1vMw==";

export const NAV = [
  { href: "/club", label: "Der Club" },
  { href: "/buchung", label: "Buchung & Preise" },
  { href: "/events", label: "Events" },
  { href: "/sponsoring", label: "Sponsoring" },
  { href: "/faq", label: "FAQ" },
  { href: "/kontakt", label: "Kontakt" },
];

/** Shared content container: full-width sections, content aligned on one grid. */
export const WRAP = "mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-16";

/**
 * Opening hours (Europe/Berlin), Monday first. Times in minutes after midnight;
 * `null` = closed all day. Source: Playtomic club page.
 */
export const OPENING_HOURS: {
  day: string;
  short: string;
  hours: [open: number, close: number] | null;
}[] = [
  { day: "Montag", short: "Mo", hours: [8 * 60, 24 * 60] },
  { day: "Dienstag", short: "Di", hours: [8 * 60, 24 * 60] },
  { day: "Mittwoch", short: "Mi", hours: [8 * 60, 24 * 60] },
  { day: "Donnerstag", short: "Do", hours: [8 * 60, 24 * 60] },
  { day: "Freitag", short: "Fr", hours: [8 * 60, 24 * 60] },
  { day: "Samstag", short: "Sa", hours: [8 * 60, 24 * 60] },
  { day: "Sonntag", short: "So", hours: [8 * 60, 24 * 60] },
];
