export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: "Products", href: "/products" },
  { label: "Industries", href: "/industries" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const contactPhone = {
  display: "+91 90104 53245",
  href: "tel:+919010453245",
  ariaLabel: "Call BMR EnterPrises at +91 90104 53245",
};
