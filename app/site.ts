export const SITE_URL = "https://papayawataamle.com";
export const SITE_NAME = "Papa Yaw Ataamle";

export const NAV_LINKS = [
  { href: "/shows", label: "Shows" },
  { href: "/videos", label: "Videos" },
  { href: "/gallery", label: "Gallery" },
  { href: "/brands", label: "Brands" },
  { href: "/about", label: "About" },
];

export const whatsappLink = (number: string, text: string) =>
  `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
