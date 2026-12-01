import type { SocialLink } from "../types";

/**
 * Instagram is configured in one place.
 * Replace both values with your real handle and profile URL.
 */
export const instagram = {
  handle: "iig_shivam_01",
  url: "https://instagram.com/iig_shivam_01",
};

export const socials: SocialLink[] = [
  {
    id: "instagram",
    label: "Instagram",
    handle: instagram.handle,
    url: instagram.url,
  },
  {
    id: "github",
    label: "GitHub",
    url: "",
  },
  {
    id: "discord",
    label: "Discord",
    url: "",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    url: "",
  },
];

export const activeSocials = socials.filter(
  (social) => social.url.trim().length > 0,
);
