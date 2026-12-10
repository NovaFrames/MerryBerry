import { Facebook, Instagram, Mail, MessageCircle } from "lucide-react";

export const sitePages = [
  { name: "Home", to: "/" },
  { name: "About", to: "/about" },
  { name: "Product", to: "/products" },
  { name: "Franchise", to: "/franchise" },
  { name: "Career", to: "/career" },
  { name: "Enquiry", to: "/enquiry" },
];

export const contactLinks = [
  { name: "Instagram", icon: Instagram, href: "https://www.instagram.com/merryberry.co.in/", external: true },
  { name: "WhatsApp", icon: MessageCircle, href: "https://wa.me/919715768735?text=Hello%2C%20I%20visited%20your%20website%20and%20would%20like%20to%20know%20more%20about%20Merry%20Berry.", external: true },
  { name: "Facebook", icon: Facebook, href: "https://www.facebook.com/vinoth.merryberry", external: true },
  { name: "Email", icon: Mail, href: "mailto:franchise@merryberry.co.in" },
];
