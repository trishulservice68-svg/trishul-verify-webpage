export const site = {
  name: "Trishul Verify",
  legalName: "Trishul Verify",
  tagline: "Trust Begins with Verification.",
  url: "https://trishulverify.com",
  description:
    "Trishul Verify provides reliable, structured and confidential background verification and employee screening services for organisations across India and global hiring teams.",
  email: "contact@trishulverify.com",
  phones: [
    { display: "+91 93546 61288", href: "tel:+919354661288", raw: "9354661288" },
    { display: "+91 70456 94545", href: "tel:+917045694545", raw: "07045694545" },
  ],
  // Render a WhatsApp CTA only when a confirmed WhatsApp-enabled number is
  // supplied via NEXT_PUBLIC_WHATSAPP_NUMBER (digits with country code).
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
  address: {
    lines: [
      "Samarth Bldg, A-103, Opp. Gundecha Trillium,",
      "Chikhal Wadi, Thakur Village,",
      "Kandivali East, Mumbai – 400101,",
      "Maharashtra, India.",
    ],
    city: "Mumbai",
    region: "Maharashtra",
    postalCode: "400101",
    country: "IN",
    mapsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=" +
      encodeURIComponent(
        "Samarth Bldg, A-103, Opp. Gundecha Trillium, Chikhal Wadi, Thakur Village, Kandivali East, Mumbai 400101, Maharashtra, India"
      ),
    mapsEmbedUrl:
      "https://www.google.com/maps?q=" +
      encodeURIComponent(
        "Samarth Bldg, A-103, Opp. Gundecha Trillium, Chikhal Wadi, Thakur Village, Kandivali East, Mumbai 400101, Maharashtra"
      ) +
      "&output=embed",
  },
} as const;

export const primaryNav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services", hasDropdown: true },
  { label: "Technology", href: "/technology" },
  { label: "Industries", href: "/industries" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Contact Us", href: "/contact" },
] as const;
