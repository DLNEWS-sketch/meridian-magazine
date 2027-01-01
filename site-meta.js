// Single source of truth for Meridian Magazine Information & Policies pages
// and verified social media links extracted from https://dlupdaz.blogspot.com/

const SITE_URL = "https://dlnews-sketch.github.io/meridian-magazine/";
const SITE_NAME = "Meridian Magazine";
const ADSENSE_ACCOUNT = "ca-pub-3140022125658069";
const REVIEW_DATE = "January 2027";
const REVIEW_ISO = "2027-01-01";

const INFO_PAGES = [
  { slug: "about", navLabel: "About Us", title: "About Us" },
  { slug: "contact", navLabel: "Contact Us", title: "Contact Us" },
  { slug: "privacy-policy", navLabel: "Privacy Policy", title: "Privacy Policy" },
  { slug: "terms", navLabel: "Terms and Conditions", title: "Terms and Conditions" },
  { slug: "disclaimer", navLabel: "Disclaimer", title: "Disclaimer" },
  { slug: "copyright-policy", navLabel: "Copyright Policy", title: "Copyright Policy" },
  { slug: "dmca", navLabel: "DMCA Policy", title: "DMCA / Copyright Infringement Policy" },
  { slug: "editorial-policy", navLabel: "Editorial Policy", title: "Editorial Policy" },
  { slug: "corrections-policy", navLabel: "Corrections Policy", title: "Corrections Policy" },
  { slug: "cookie-policy", navLabel: "Cookie Policy", title: "Cookie Policy" },
  { slug: "advertising-policy", navLabel: "Advertising Policy", title: "Advertising and Affiliate Disclosure Policy" },
  { slug: "accessibility", navLabel: "Accessibility Statement", title: "Accessibility Statement" }
];

// Exact, unmodified URLs retrieved from https://dlupdaz.blogspot.com/
const SOCIAL_LINKS = [
  {
    id: "whatsapp-channel",
    name: "WhatsApp",
    sub: "Follow Channel",
    aria: "Follow Meridian Magazine on WhatsApp Channel",
    url: "https://whatsapp.com/channel/0029Vb7wp5g9mrGcw8iCaQ2Z",
    color: "#1a8e4b",
    icon: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.95L0 24l6.33-1.66a11.87 11.87 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42zM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.89-9.89 9.89zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.48-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z"/></svg>`
  },
  {
    id: "telegram",
    name: "Telegram",
    sub: "@dlupdaz",
    aria: "Join Meridian Magazine on Telegram",
    url: "https://t.me/dlupdaz",
    color: "#1f8cc7",
    icon: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0h-.056zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.479.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>`
  },
  {
    id: "facebook",
    name: "Facebook",
    sub: "Follow Page",
    aria: "Follow Meridian Magazine on Facebook",
    url: "https://www.facebook.com/share/1EkjsciTnx/",
    color: "#1877f2",
    icon: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073c0 6.026 4.388 11.021 10.125 11.927v-8.437H7.078v-3.49h3.047V9.412c0-3.025 1.792-4.696 4.533-4.696 1.312 0 2.686.236 2.686.236v2.971H15.83c-1.491 0-1.956.931-1.956 1.886v2.264h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.099 24 12.073z"/></svg>`
  },
  {
    id: "instagram",
    name: "Instagram",
    sub: "@drlight247",
    aria: "Follow Meridian Magazine on Instagram",
    url: "https://www.instagram.com/drlight247?igsh=MWdjOHNwNnhlZmgxMQ==",
    color: "#c13584",
    icon: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>`
  },
  {
    id: "tiktok",
    name: "TikTok",
    sub: "@drlight247",
    aria: "Follow Meridian Magazine on TikTok",
    url: "https://www.tiktok.com/@drlight247.blogspot.com?_r=1&_t=ZS-97yebbM0ocO",
    color: "#16181a",
    icon: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.84-.1z"/></svg>`
  },
  {
    id: "youtube",
    name: "YouTube",
    sub: "@drlight247",
    aria: "Subscribe to Meridian Magazine on YouTube",
    url: "https://youtube.com/@drlight247?si=JwuYPWSQ7ZxAv9VJ",
    color: "#d92626",
    icon: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>`
  },
  {
    id: "x",
    name: "X",
    sub: "@officialdrlight",
    aria: "Follow Meridian Magazine on X (Twitter)",
    url: "https://x.com/officialdrlight",
    color: "#16181a",
    icon: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`
  }
];

const WHATSAPP_DIRECT_URL = "https://wa.me/2349011388515";

function escapeHtmlAttr(str) {
  return String(str).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function renderSocialIconsRow(extraClass = "") {
  const cls = extraClass ? `footer-social-row ${extraClass}` : "footer-social-row";
  return `<div class="${cls}" aria-label="Social media links">
${SOCIAL_LINKS.map((s) => `  <a class="footer-social-link" style="--social-color:${s.color}" href="${escapeHtmlAttr(s.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtmlAttr(s.aria)}" title="${escapeHtmlAttr(s.name)}">${s.icon}</a>`).join("\n")}
</div>`;
}

function renderFollowBand(embedded = false) {
  const wrapperClass = embedded ? "social-band social-band--embedded" : "social-band";
  const inner = `<div class="social-band__head">
      <span class="social-band__kicker">Community</span>
      <h2 id="followMeridianHeading" class="social-band__title">FOLLOW MERIDIAN MAGAZINE</h2>
      <p class="social-band__desc">Stay connected with Meridian Magazine. Follow us on your favourite social media platforms for the latest music, entertainment, technology and digital culture updates.</p>
    </div>
    <div class="social-grid">
${SOCIAL_LINKS.map((s) => `      <a class="social-card" style="--social-color:${s.color}" href="${escapeHtmlAttr(s.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtmlAttr(s.aria)}">
        <span class="social-card__icon">${s.icon}</span>
        <span class="social-card__meta">
          <span class="social-card__name">${escapeHtmlAttr(s.name)}</span>
          <span class="social-card__sub">${escapeHtmlAttr(s.sub)}</span>
        </span>
      </a>`).join("\n")}
    </div>`;

  if (embedded) {
    return `<section class="${wrapperClass}" aria-labelledby="followMeridianHeading">\n  ${inner}\n</section>`;
  }
  return `<section class="${wrapperClass}" aria-labelledby="followMeridianHeading">\n  <div class="container">\n    ${inner}\n  </div>\n</section>`;
}

function renderPolicyFooterLinks(prefix = "./", useAbsolute = false) {
  return INFO_PAGES.map((p) => {
    const href = useAbsolute ? `${SITE_URL}${p.slug}/` : `${prefix}${p.slug}/`;
    return `<li><a href="${href}">${p.navLabel}</a></li>`;
  }).join("\n            ");
}

module.exports = {
  SITE_URL,
  SITE_NAME,
  ADSENSE_ACCOUNT,
  REVIEW_DATE,
  REVIEW_ISO,
  INFO_PAGES,
  SOCIAL_LINKS,
  WHATSAPP_DIRECT_URL,
  renderSocialIconsRow,
  renderFollowBand,
  renderPolicyFooterLinks
};
