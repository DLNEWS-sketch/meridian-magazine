const fs = require("node:fs");
const path = require("node:path");
const {
  SITE_URL,
  SITE_NAME,
  ADSENSE_ACCOUNT,
  REVIEW_DATE,
  REVIEW_ISO,
  INFO_PAGES,
  WHATSAPP_DIRECT_URL,
  renderSocialIconsRow,
  renderFollowBand,
  renderPolicyFooterLinks
} = require("./site-meta.js");

const ROOT = __dirname;
const EMAIL_PLACEHOLDER = (label) => `<span class="placeholder-box">[Placeholder: ${label} — add your verified email]</span>`;

const CONTENT_BY_SLUG = {
  "about": {
    kicker: "Publication",
    title: "About Us",
    seoTitle: "About Us — Meridian Magazine",
    metaDesc: "Learn about Meridian Magazine, an independent digital publication covering Afrobeats, African and global music, entertainment, technology, AI, business, and digital culture.",
    lead: "Meridian Magazine is an independent digital publication committed to informing, inspiring, and educating curious readers across Nigeria, Africa, and the wider world.",
    showLegalNotice: false,
    body: `
      <div class="founder-card">
        <img src="../images/founder.jpg" alt="Adeyemo Boluwatife Micheal, founder of Meridian Magazine" width="88" height="88" loading="lazy" />
        <div>
          <h3>Adeyemo Boluwatife Micheal</h3>
          <p><strong>Founder &amp; Publisher, Meridian Magazine</strong><br />Building an independent editorial space where music, technology, culture, and thoughtful journalism meet.</p>
        </div>
      </div>

      <h2>Who We Are</h2>
      <p>Meridian Magazine was created as a calm, modern, and trustworthy digital home for journalism, essays, explainers, and cultural commentary. In an online environment crowded with recycled headlines and rushed updates, we believe a good story should be clear, accurate, grounded in context, and worth your time.</p>
      <p>Originally launched with long-form essays across culture, craft, sports, design, science, and contemporary life, Meridian Magazine brings together independent reporting and accessible digital storytelling designed to read cleanly on mobile phones, tablets, and desktop computers.</p>

      <h2>Our Purpose, Mission &amp; Vision</h2>
      <div class="info-grid">
        <div class="info-card">
          <h3>Purpose</h3>
          <p>To inform, inspire, and educate readers by documenting the sounds, technologies, ideas, and businesses shaping modern life in Africa and around the world.</p>
        </div>
        <div class="info-card">
          <h3>Mission</h3>
          <p>To publish verified, well-structured, and reader-first digital journalism that separates facts from speculation and gives complex stories the clarity they deserve.</p>
        </div>
        <div class="info-card">
          <h3>Vision</h3>
          <p>To grow into a respected independent digital publication recognized for editorial integrity, cultural insight, responsible innovation, and long-term value for readers.</p>
        </div>
      </div>

      <h2>What We Cover</h2>
      <p>Our editorial coverage spans the creative industries, emerging technology, and modern entrepreneurship — alongside our existing magazine sections in Sports, Design, Science, Travel, and Essays:</p>
      <ul>
        <li><strong>Afrobeats and African music:</strong> Artists, breakout street-pop voices, albums, cross-continental fusions, festivals, producers, and the stories shaping Africa's evolving sound.</li>
        <li><strong>International music and entertainment:</strong> Major global releases, chart developments, film, television, live tours, and cultural conversations with lasting relevance.</li>
        <li><strong>Music industry news and developments:</strong> Streaming economics, publishing rights, licensing, touring infrastructure, distribution, record labels, and sustainable creator careers.</li>
        <li><strong>Technology and gadgets:</strong> Smartphones, consumer hardware, software tools, connectivity, product launches, and practical explainers for everyday users.</li>
        <li><strong>Artificial intelligence:</strong> Practical AI developments, creative tools, ethics, policy debates, and how intelligent systems affect work, media, and learning.</li>
        <li><strong>Business and entrepreneurship:</strong> Independent founders, digital economies, media businesses, startups, and clear educational context on industry trends.</li>
        <li><strong>Digital culture and emerging trends:</strong> Social platforms, creator economies, internet communities, online publishing, and the habits shaping how people connect today.</li>
      </ul>

      <h2>Editorial Values</h2>
      <p>Every article published on Meridian Magazine is guided by our <a href="../editorial-policy/">Editorial Policy</a> and <a href="../corrections-policy/">Corrections Policy</a>. We strive to attribute sources clearly, correct factual errors promptly and transparently, label opinion distinctly from straight reporting, and use modern tools — including AI assistance — responsibly under human review.</p>

      <h2>Connect With Us</h2>
      <p>Have a story tip, correction, feedback, or partnership idea? Visit our <a href="../contact/">Contact Us</a> page or message us directly via our official community channels below. Meridian Magazine is independent and reader-supported — thank you for reading.</p>
      ${renderFollowBand(true)}
    `
  },

  "contact": {
    kicker: "Get in Touch",
    title: "Contact Us",
    seoTitle: "Contact Us — Meridian Magazine",
    metaDesc: "Contact Meridian Magazine for general enquiries, editorial pitches, corrections and feedback, copyright complaints, and advertising or partnership opportunities.",
    lead: "We welcome reader feedback, story tips, factual corrections, copyright notices, and legitimate partnership enquiries. Choose the right desk below so we can respond efficiently.",
    showLegalNotice: false,
    body: `
      <h2>Direct &amp; Verified Contact Option</h2>
      <p>No public email address is currently published in this repository. Until dedicated email addresses are configured and verified, you can reach us for direct enquiries and advertising conversations through our verified WhatsApp business/community link below (as configured on our sister channel DLUPDAZ):</p>
      <div class="info-card" style="margin:16px 0 24px">
        <h3>WhatsApp Direct Enquiries &amp; Advertising</h3>
        <p>Available for quick enquiries, editorial tips, and advertising or partnership discussions.</p>
        <a href="${WHATSAPP_DIRECT_URL}" target="_blank" rel="noopener noreferrer">Message on WhatsApp (+234 901 138 8515) &rarr;</a>
      </div>

      <h2>Contact Desks</h2>
      <p>Please replace the clearly labelled email placeholders below with your verified Meridian Magazine email addresses once they are active:</p>
      <div class="info-grid">
        <div class="info-card">
          <h3>General Enquiries</h3>
          <p>Questions about Meridian Magazine, reader support, website issues, or general messages.</p>
          <p style="margin-top:8px">${EMAIL_PLACEHOLDER("General Email")}</p>
        </div>
        <div class="info-card">
          <h3>Editorial Enquiries</h3>
          <p>Story pitches, press releases, interview requests, music submissions, and news tips.</p>
          <p style="margin-top:8px">${EMAIL_PLACEHOLDER("Editorial Email")}</p>
        </div>
        <div class="info-card">
          <h3>Corrections &amp; Feedback</h3>
          <p>Spot a factual error, typo, outdated detail, or broken link? Include the article URL and supporting source. See our <a href="../corrections-policy/">Corrections Policy</a>.</p>
          <p style="margin-top:8px">${EMAIL_PLACEHOLDER("Corrections Email")}</p>
        </div>
        <div class="info-card">
          <h3>Copyright Complaints</h3>
          <p>For rights-holder notices, permission requests, or takedown claims, please review our <a href="../dmca/">DMCA / Copyright Infringement Policy</a> before writing.</p>
          <p style="margin-top:8px">${EMAIL_PLACEHOLDER("Copyright / Legal Email")}</p>
        </div>
        <div class="info-card">
          <h3>Advertising &amp; Partnerships</h3>
          <p>Sponsored placements, display campaigns, brand collaborations, and media kits. Review our <a href="../advertising-policy/">Advertising Policy</a>.</p>
          <p style="margin-top:8px">${EMAIL_PLACEHOLDER("Advertising Email")}</p>
          <a href="${WHATSAPP_DIRECT_URL}" target="_blank" rel="noopener noreferrer">Or enquire on WhatsApp &rarr;</a>
        </div>
        <div class="info-card">
          <h3>Privacy &amp; Accessibility</h3>
          <p>Data-protection enquiries or accessibility feedback regarding desktop, tablet, or mobile reading.</p>
          <p style="margin-top:8px">${EMAIL_PLACEHOLDER("Privacy / Accessibility Email")}</p>
        </div>
      </div>

      <h2>Before You Message Us</h2>
      <ul>
        <li><strong>Include the exact URL</strong> if your enquiry refers to a specific article or page.</li>
        <li><strong>Provide verifiable links or documentation</strong> for corrections, news tips, or copyright notices.</li>
        <li><strong>Response times:</strong> We aim to review genuine reader messages and urgent correction requests as promptly as possible, though response times may vary for unsolicited pitches.</li>
        <li><strong>Physical Address:</strong> <span class="placeholder-box">[Placeholder: Add verified mailing address if applicable — do not leave blank if required for specific legal notices]</span></li>
      </ul>

      ${renderFollowBand(true)}
    `
  },

  "privacy-policy": {
    kicker: "Legal & Data",
    title: "Privacy Policy",
    seoTitle: "Privacy Policy — Meridian Magazine",
    metaDesc: "Read Meridian Magazine's Privacy Policy covering anonymous first-party analytics, visitor information, Formspree newsletter sign-ups, localStorage, cookies, security, and privacy rights.",
    lead: "This Privacy Policy explains how Meridian Magazine handles information when you visit, read, save articles, or subscribe to our newsletter on this website.",
    showLegalNotice: true,
    body: `
      <h2>1. Scope &amp; Overview</h2>
      <p>Meridian Magazine (<code>https://dlnews-sketch.github.io/meridian-magazine/</code>) is hosted as a static website on GitHub Pages. We aim to collect only the minimum information needed to operate the site cleanly and deliver features you actively choose to use.</p>
      <p>This policy is drafted with Nigerian data-protection principles (including general awareness of the Nigeria Data Protection Act, 2023) and applicable international privacy expectations in mind. However, Meridian Magazine does not claim formal registration with any regulator unless explicitly verified and disclosed.</p>

      <h2>2. Information Collected Automatically</h2>
      <p>When you visit our website, basic technical information may be processed automatically by our hosting infrastructure (GitHub Pages) or your browser to deliver web pages reliably and protect against abuse. Depending on hosting provider practices, this may include your IP address, browser type, operating system, referring page, requested URL, and date/time of access.</p>
      <p>When the Meridian first-party analytics service is configured, the Cloudflare Worker receives the page path (without query strings or fragments), referring domain (not the full referring URL), approximate device class, and a temporary session identifier. It hashes that identifier with a daily secret, then stores the path, referrer domain, device class, timestamp, and hash in Cloudflare D1. The original identifier and visitor IP address are not stored in the analytics database. Analytics records are retained for up to 90 days and then automatically deleted. Analytics uses session-only browser storage and does not set cookies.</p>

      <h2>3. Information You Voluntarily Submit</h2>
      <ul>
        <li><strong>Newsletter Subscription ("The Sunday Letter"):</strong> If you voluntarily enter your email address in the newsletter form on our homepage, your submission is processed through <strong>Formspree</strong> (<code>formspree.io</code>) solely so we can manage and send newsletter updates. Please review Formspree's own privacy policy for details on how it handles submitted form data.</li>
        <li><strong>Direct Communications:</strong> If you contact us via WhatsApp, social media, or email (once configured), we receive whatever contact details and message content you choose to send so we can respond to your enquiry.</li>
      </ul>

      <h2>4. Local Browser Storage &amp; Offline Caching</h2>
      <p>Our website uses standard browser features locally on your device:</p>
      <ul>
        <li><strong>localStorage (<code>meridian_saved_articles_v1</code>):</strong> Stores the list of articles you choose to bookmark in your Saved Reading List so they remain saved between visits in that browser.</li>
        <li><strong>sessionStorage (<code>meridian_analytics_session_v1</code>):</strong> When analytics is configured, holds a random, temporary identifier for the current browser tab session. It is not a cookie and is removed by the browser when the tab session ends.</li>
        <li><strong>Service Worker Cache (<code>sw.js</code>):</strong> Temporarily stores copies of website pages, images, and icons in your browser cache so Meridian Magazine loads faster and can remain readable offline as an installable web app (PWA).</li>
      </ul>
      <p>You can clear locally stored items and cached pages anytime through your browser's site-data settings.</p>

      <h2>5. Cookies &amp; Similar Technologies</h2>
      <p>Meridian Magazine's first-party analytics uses temporary session storage, not cookies. The website does not directly write advertising cookies. For full details on browser storage and third-party services, please read our <a href="../cookie-policy/">Cookie Policy</a>.</p>

      <h2>6. Website Analytics</h2>
      <p>Meridian's Cloudflare-hosted first-party analytics is designed to report aggregate page views, daily unique browser-tab sessions, page paths, referring domains, and approximate device classes. It does not use third-party analytics scripts, cookies, full referrer URLs, query strings, or stored IP addresses. The analytics Worker and database must be configured by the site operator before reports can be collected. Records are automatically deleted after 90 days. You can prevent analytics session storage by blocking browser storage; when storage is unavailable, the page still functions and the identifier is not retained between page views.</p>

      <h2>7. Advertising Services</h2>
      <p>Public pages of Meridian Magazine include a Google AdSense account verification meta tag (<code>google-adsense-account</code>). At the time of this review, no live AdSense ad-delivery script is embedded directly in the homepage source code. If Google AdSense or another advertising network is activated to serve ads, those third-party providers may use cookies or similar identifiers to deliver, measure, or personalize ads subject to their own privacy policies and applicable consent settings.</p>

      <h2>8. Third-Party Services &amp; External Links</h2>
      <p>Our website relies on or links to external services, each governed by its own privacy terms:</p>
      <ul>
        <li><strong>GitHub Pages</strong> (website hosting)</li>
        <li><strong>Formspree</strong> (newsletter form submission processing)</li>
        <li><strong>External social platforms</strong> linked from our site (WhatsApp, Telegram, Facebook, Instagram, TikTok, YouTube, and X)</li>
        <li><strong>Editorial source links</strong> referenced inside articles</li>
      </ul>
      <p>We are not responsible for the privacy practices, content, or security of external websites you visit after leaving Meridian Magazine.</p>

      <h2>9. Data Security &amp; Retention</h2>
      <p>Our site is served over HTTPS via GitHub Pages. Information you store in your browser (Saved Reading List) stays on your device until you remove it or clear browser data. Newsletter emails submitted via Formspree and messages sent via external platforms are retained only as long as reasonably necessary to operate the newsletter, respond to enquiries, or satisfy applicable legal obligations. No online transmission or storage method can be guaranteed 100% secure.</p>

      <h2>10. Children's Privacy</h2>
      <p>Meridian Magazine is intended for a general readership and does not knowingly collect personal information from children under the age of 13 (or the higher minimum age where required by local law). If you believe a child has submitted personal information through our newsletter form or direct messages, please contact us so we can request its removal.</p>

      <h2>11. Your Privacy Rights</h2>
      <p>Depending on your location (including under Nigerian and applicable international data-protection frameworks), you may have the right to:</p>
      <ul>
        <li>Request information about personal data you have voluntarily submitted to us;</li>
        <li>Ask us to correct inaccurate contact details or delete your newsletter submission;</li>
        <li>Unsubscribe from future newsletter emails at any time;</li>
        <li>Clear locally stored reading-list data and offline caches in your browser;</li>
        <li>Lodge a concern with a relevant data-protection authority if you believe your rights have been infringed.</li>
      </ul>

      <h2>12. Contact Us About Privacy</h2>
      <p>To submit a privacy question or deletion request, please use our <a href="../contact/">Contact Us</a> page or email: ${EMAIL_PLACEHOLDER("Privacy Email")}.</p>
      <p>We may update this Privacy Policy periodically as features or third-party services change. Changes take effect once published on this page with an updated review date.</p>
    `
  },

  "terms": {
    kicker: "Legal",
    title: "Terms and Conditions",
    seoTitle: "Terms and Conditions — Meridian Magazine",
    metaDesc: "Review the Terms and Conditions governing your access to and use of Meridian Magazine, including permitted use, intellectual property, external links, liability, and governing law.",
    lead: "By accessing or using Meridian Magazine, you agree to be bound by these Terms and Conditions. Please read them carefully before browsing, sharing, or relying on content published on the site.",
    showLegalNotice: true,
    body: `
      <h2>1. Acceptance of Terms</h2>
      <p>These Terms and Conditions apply to all visitors, readers, and users of Meridian Magazine (<code>https://dlnews-sketch.github.io/meridian-magazine/</code>). If you do not agree with any part of these terms, please discontinue using the website.</p>

      <h2>2. Permitted Website Use</h2>
      <p>You may browse, read, print for personal non-commercial use, bookmark locally, and share direct links to publicly available articles on Meridian Magazine, provided you do not alter the content or misrepresent its source.</p>

      <h2>3. Prohibited Activities</h2>
      <p>When using Meridian Magazine, you agree not to:</p>
      <ul>
        <li>Copy, scrape, republish, mirror, or redistribute substantial portions of our original content without written permission;</li>
        <li>Use automated bots, crawlers, or scripts in a way that disrupts hosting availability or extracts content in bulk;</li>
        <li>Attempt to gain unauthorized access to restricted areas, administrative tools, APIs, or hosting infrastructure;</li>
        <li>Introduce malware, phishing links, spam, or harmful code through any form or communication channel;</li>
        <li>Use our name, logo, articles, or editorial identity to impersonate Meridian Magazine or mislead others;</li>
        <li>Engage in unlawful, defamatory, harassing, or infringing conduct connected to this website.</li>
      </ul>

      <h2>4. Intellectual Property &amp; Copyright Ownership</h2>
      <p>Original text, essays, editorial graphics, layout styling, and branding published on Meridian Magazine are owned by Meridian Magazine or used with permission or under applicable attribution rules. Third-party trademarks, product names, logos, and quoted works belong to their respective owners. See our <a href="../copyright-policy/">Copyright Policy</a> and <a href="../dmca/">DMCA Policy</a> for full details.</p>

      <h2>5. User-Submitted Information</h2>
      <p>When you submit information through our newsletter form, email, WhatsApp, or social channels (such as tips, corrections, or feedback), you agree to provide accurate, lawful information that does not infringe the rights of others. Submitting an unsolicited pitch or story idea does not obligate us to publish it, compensate you, or treat non-confidential ideas as exclusive unless expressly agreed in writing.</p>

      <h2>6. External Links &amp; Third-Party Services</h2>
      <p>Meridian Magazine links to external websites, music and video platforms, social channels, and third-party services (such as Formspree for newsletter delivery and GitHub Pages for hosting). Those websites and services operate independently under their own terms and privacy policies. We do not endorse or assume responsibility for third-party content, availability, products, or practices.</p>

      <h2>7. Website Availability</h2>
      <p>We strive to keep Meridian Magazine accessible and reliable, including offline reading support for previously cached articles. However, we do not guarantee uninterrupted, error-free, or permanently available access. Pages, features, or articles may be updated, paused, archived, or removed at any time without prior notice.</p>

      <h2>8. Disclaimer &amp; Limitation of Liability</h2>
      <p>All content on Meridian Magazine is provided on an "as is" and "as available" basis for general informational and educational purposes, as further explained in our <a href="../disclaimer/">Disclaimer</a>. To the maximum extent permitted by applicable law, Meridian Magazine, its founder, contributors, and affiliates shall not be liable for any direct, indirect, incidental, consequential, or special loss or damage arising from your access to, use of, or inability to use this website, or from reliance on any content published here or on linked external sites.</p>

      <h2>9. Changes to These Terms</h2>
      <p>We may revise these Terms and Conditions from time to time to reflect legal, technical, or editorial updates. Updated terms will be published on this page with the revised review date. Continued use of Meridian Magazine after updates are posted indicates acceptance of the revised terms.</p>

      <h2>10. Governing Law</h2>
      <p>These Terms and Conditions are drafted with the laws of the Federal Republic of Nigeria in mind as general context, without prejudice to any mandatory consumer, privacy, or copyright protections that may apply in a visitor's jurisdiction. Any unresolved dispute should first be raised with us in good faith via our <a href="../contact/">Contact Us</a> page before pursuing formal remedies.</p>

      <h2>11. Contact</h2>
      <p>Questions about these Terms and Conditions may be sent through our <a href="../contact/">Contact Us</a> page or to ${EMAIL_PLACEHOLDER("Legal / General Email")}.</p>
    `
  },

  "disclaimer": {
    kicker: "Legal",
    title: "Disclaimer",
    seoTitle: "Disclaimer — Meridian Magazine",
    metaDesc: "Read Meridian Magazine's general disclaimer covering news, music industry, technology, AI, business, accuracy, opinions, external links, and no professional advice.",
    lead: "All articles, features, guides, and commentary published on Meridian Magazine are provided for general informational, cultural, and educational purposes only.",
    showLegalNotice: true,
    body: `
      <h2>1. General Information Disclaimer</h2>
      <p>While Meridian Magazine works carefully to publish accurate and thoughtfully researched content, we make no representations or warranties of any kind — express or implied — regarding the completeness, accuracy, reliability, suitability, or ongoing availability of information presented on this website.</p>

      <h2>2. News &amp; Entertainment Disclaimer</h2>
      <p>Music, entertainment, and cultural news evolves rapidly. Release dates, chart figures, festival schedules, tour announcements, collaborations, and industry developments may change after an article is published. Readers should verify time-sensitive details with official artist, label, or event sources.</p>

      <h2>3. Music Industry Information</h2>
      <p>Coverage of streaming metrics, music rights, licensing, royalties, distribution deals, and creator revenues is intended purely to explain industry trends and context. It should not be treated as legal, contract, publishing, or career representation advice.</p>

      <h2>4. Technology &amp; Artificial Intelligence Information</h2>
      <p>Articles covering gadgets, apps, software, cybersecurity, and artificial intelligence reflect information available at the time of writing. Hardware specs, pricing, platform policies, software features, and AI capabilities change frequently. Readers should check official manufacturer or developer documentation before making purchasing, security, or technical deployment decisions.</p>

      <h2>5. Business &amp; Financial Information</h2>
      <p>Any discussion of startups, entrepreneurship, digital economies, sponsorships, revenue models, or market developments is for educational and informational context only. Nothing on Meridian Magazine constitutes financial, investment, tax, accounting, or legal advice.</p>

      <h2>6. Accuracy of Published Information</h2>
      <p>We strive to verify facts before publication and to maintain transparent error-handling practices under our <a href="../corrections-policy/">Corrections Policy</a>. Still, occasional errors, omissions, or outdated figures can occur. If you spot an issue, please notify us via our <a href="../contact/">Contact Us</a> page so we can review and update the article.</p>

      <h2>7. Opinions &amp; Editorial Content</h2>
      <p>Essays, reviews, criticism, and commentary reflect the viewpoints and interpretations of their individual authors at the time of writing. Unless explicitly stated otherwise, individual opinions do not represent the official position of any third party, advertiser, artist, or institution mentioned.</p>

      <h2>8. External Links</h2>
      <p>Articles and pages may link to external websites, social media channels, or third-party sources for convenience and context. We do not control the ongoing content, accuracy, or policies of external websites and do not automatically endorse every view expressed on linked pages.</p>

      <h2>9. No Professional Advice &amp; Limitation of Liability</h2>
      <p>Always consult a qualified professional (such as a lawyer, licensed financial advisor, accountant, healthcare provider, or certified technical specialist) before acting on information that could carry legal, financial, medical, or operational consequences. To the fullest extent permitted by applicable law, Meridian Magazine accepts no liability for losses or damages resulting from reliance on published content.</p>
    `
  },

  "copyright-policy": {
    kicker: "Intellectual Property",
    title: "Copyright Policy",
    seoTitle: "Copyright Policy — Meridian Magazine",
    metaDesc: "Understand copyright ownership, reproduction rules, attribution requirements, permission requests, and third-party rights at Meridian Magazine.",
    lead: "Meridian Magazine respects the intellectual property rights of creators, journalists, photographers, musicians, and publishers — and expects the same respect for our original work.",
    showLegalNotice: true,
    body: `
      <h2>1. Ownership of Original Content</h2>
      <p>Unless explicitly stated otherwise, all original content published on Meridian Magazine — including articles, essays, headlines, summaries, editorial layout, original SVG illustrations, and site branding — is protected under applicable copyright principles, including the general framework of the Nigerian Copyright Act, 2022 and relevant international conventions.</p>
      <p>Meridian Magazine does not claim ownership of third-party trademarks, artist names, brand logos, quoted statements, or externally hosted materials featured for commentary or reference.</p>

      <h2>2. Reproduction &amp; Redistribution Restrictions</h2>
      <p>Without prior written permission from Meridian Magazine, you may <strong>not</strong>:</p>
      <ul>
        <li>Copy and republish entire articles or substantial sections on another website, blog, app, newsletter, or print publication;</li>
        <li>Remove author bylines, dates, attribution notes, or copyright notices;</li>
        <li>Repackage, sell, license, or translate Meridian Magazine articles for commercial distribution;</li>
        <li>Train, fine-tune, or populate commercial republication feeds using scraped full-text copies of our original articles where prohibited by applicable law.</li>
      </ul>

      <h2>3. Permitted Sharing &amp; Proper Attribution</h2>
      <p>We encourage readers and fellow publications to share and discuss our stories responsibly. You may:</p>
      <ul>
        <li>Share direct links to Meridian Magazine articles on social media, messaging apps, or websites;</li>
        <li>Quote a brief, relevant excerpt (generally one short paragraph or a few lines) for commentary, review, research, or news reporting — provided you clearly credit <strong>Meridian Magazine</strong>, name the author when available, and link directly back to the original article URL.</li>
      </ul>

      <h2>4. Permission Requests</h2>
      <p>If you would like to reprint an article, syndicate content, reuse original illustrations, or license material for educational or commercial use, please contact us via our <a href="../contact/">Contact Us</a> page or email ${EMAIL_PLACEHOLDER("Permissions / Copyright Email")} with the article URL, intended use, audience, and publication format.</p>

      <h2>5. Third-Party Copyrighted Materials</h2>
      <p>Where third-party materials (such as brief quotations, press visuals, embedded previews, or referenced statistics) appear on Meridian Magazine, they remain the property of their respective copyright holders and are used with attribution, permission, or under applicable fair-dealing / fair-use concepts where appropriate.</p>

      <h2>6. Reporting Copyright Infringement</h2>
      <p>If you believe material published on Meridian Magazine infringes your copyright — or if your work was credited incorrectly — please follow the structured procedure on our <a href="../dmca/">DMCA / Copyright Infringement Policy</a> page so we can investigate promptly and take appropriate action.</p>
    `
  },

  "dmca": {
    kicker: "Intellectual Property",
    title: "DMCA / Copyright Infringement Policy",
    seoTitle: "DMCA & Copyright Infringement Policy — Meridian Magazine",
    metaDesc: "How to submit a copyright infringement complaint, required notice details, review and takedown process, and counter-notification procedure at Meridian Magazine.",
    lead: "Meridian Magazine takes credible copyright complaints seriously and maintains a clear notice-and-review process for rights holders who believe their protected work has been used without authorization.",
    showLegalNotice: true,
    body: `
      <h2>1. Scope &amp; Non-Registration Notice</h2>
      <p>This policy sets out Meridian Magazine's voluntary procedure for receiving, evaluating, and responding to copyright infringement notices and counter-notifications, referencing widely recognized notice-and-takedown practices (including those associated with the U.S. Digital Millennium Copyright Act and Nigeria's Copyright Act, 2022).</p>
      <p><strong>Important transparency note:</strong> Meridian Magazine does <strong>not</strong> claim to be formally registered as a DMCA-designated agent with the U.S. Copyright Office or enrolled in any specific statutory copyright programme unless separately announced and verified.</p>

      <h2>2. How to Submit a Copyright Complaint</h2>
      <p>If you are a copyright owner — or legally authorized to act on one's behalf — please send a written complaint to our copyright desk:</p>
      <ul>
        <li><strong>Email:</strong> ${EMAIL_PLACEHOLDER("Copyright / DMCA Email")}</li>
        <li><strong>Alternative contact:</strong> See our <a href="../contact/">Contact Us</a> page while dedicated email addresses are being finalized.</li>
        <li><strong>Subject line:</strong> <code>Copyright Infringement Notice — [Title or Work]</code></li>
      </ul>

      <h2>3. Required Information in Your Notice</h2>
      <p>To help us review your claim fairly and quickly, please include all of the following details:</p>
      <ol>
        <li><strong>Identification of the copyrighted work:</strong> A clear description of the original work claimed to have been infringed (with a link to the official source or publication if available).</li>
        <li><strong>Identification of the allegedly infringing material:</strong> The exact Meridian Magazine URL(s) and specific text, image, or element you want reviewed.</li>
        <li><strong>Your contact information:</strong> Full name, organization (if applicable), return email address, and phone number.</li>
        <li><strong>Good-faith statement:</strong> A statement that you have a good-faith belief the disputed use is not authorized by the copyright owner, its agent, or applicable law.</li>
        <li><strong>Accuracy &amp; authority statement:</strong> A statement that the information in your notice is accurate and that you are the copyright owner or authorized to act on the owner's behalf.</li>
        <li><strong>Signature:</strong> Your physical or typed electronic signature.</li>
      </ol>

      <h2>4. Review &amp; Response Process</h2>
      <p>Upon receiving a complete, good-faith complaint, we will:</p>
      <ul>
        <li>Acknowledge receipt where a valid contact method is provided;</li>
        <li>Review the referenced URL, source attribution, and licensing or fair-dealing context;</li>
        <li>Where infringement is substantiated or unclear, temporarily restrict, edit, replace, credit, or remove the material while conducting review;</li>
        <li>Notify the uploader or contributing author when applicable so they may respond.</li>
      </ul>
      <p>Incomplete notices that omit the exact URL or basis of ownership may require follow-up before action can be taken.</p>

      <h2>5. Counter-Notification Procedure</h2>
      <p>If you believe material you contributed was removed or altered due to a mistake or misidentification, you may submit a written counter-notification containing:</p>
      <ol>
        <li>Your full name and valid contact details;</li>
        <li>Identification of the removed or modified material and its previous URL on Meridian Magazine;</li>
        <li>A good-faith statement explaining why you believe the removal resulted from error, permission, or lawful use (with supporting proof or licence documentation);</li>
        <li>Your physical or typed electronic signature.</li>
      </ol>
      <p>We will review credible counter-notifications in good faith and may restore content if the dispute is resolved or the claim is withdrawn. Repeat, verified infringers may have contributor privileges permanently revoked.</p>

      <h2>6. Misrepresentation Notice</h2>
      <p>Please do not submit knowingly false, abusive, or bad-faith copyright claims to suppress legitimate journalism, criticism, or commentary.</p>
    `
  },

  "editorial-policy": {
    kicker: "Standards",
    title: "Editorial Policy",
    seoTitle: "Editorial Policy — Meridian Magazine",
    metaDesc: "Read Meridian Magazine's editorial standards covering accuracy, reliable sourcing, fairness, independence, opinion labeling, responsible AI use, images, and ethics.",
    lead: "Trust is the most important asset any independent publication holds. This Editorial Policy outlines the principles that guide how Meridian Magazine plans, verifies, writes, illustrates, and updates its journalism.",
    showLegalNotice: false,
    body: `
      <h2>1. Accuracy &amp; Verification</h2>
      <p>Accuracy comes before speed. Before publishing factual claims — whether dates, chart data, release information, quotes, statistics, or technical specifications — we strive to verify them against primary documentation, official announcements, or multiple credible reports. Where facts remain unconfirmed or developing, we say so plainly rather than speculating.</p>

      <h2>2. Reliable Sources</h2>
      <p>We favour primary sources whenever possible: official artist or label statements, company documentation, public records, original research, and direct interviews. When reporting information originating from another reputable outlet, we attribute that source transparently and link back where helpful.</p>

      <h2>3. Responsible Reporting</h2>
      <p>We aim to avoid sensationalism, unverified rumours, defamation, or unnecessary harm. Reports involving disputes, allegations, or sensitive personal matters require careful verification and measured, factual language.</p>

      <h2>4. Fairness &amp; Balance</h2>
      <p>Stories involving differing perspectives or public disagreements should represent relevant viewpoints fairly and accurately. When an article criticizes a product, company, or policy, we seek to ground that critique in clear evidence and context.</p>

      <h2>5. Editorial Independence</h2>
      <p>Meridian Magazine maintains editorial independence. Advertisers, sponsors, affiliate partners, record labels, PR teams, and tech companies do <strong>not</strong> dictate our news judgment, ratings, reviews, or conclusions. Commercial relationships are governed separately under our <a href="../advertising-policy/">Advertising and Affiliate Disclosure Policy</a>.</p>

      <h2>6. Separation of News &amp; Opinion</h2>
      <p>We distinguish straight informational reporting from essays, reviews, and opinion columns. Analysis and personal commentary should be framed clearly so readers always know whether they are reading verified facts or an author's perspective.</p>

      <h2>7. Responsible Use of AI</h2>
      <p>Meridian Magazine may use artificial intelligence tools to assist with brainstorming, outlining, editing, grammar checks, or drafting workflows (for example, inside our private editorial studio). However:</p>
      <ul>
        <li>AI-assisted text must never be published without human editorial review and fact-checking;</li>
        <li>We do not publish fabricated quotes, invented statistics, or unsupported factual claims generated by AI;</li>
        <li>AI tools do not replace editorial judgment, accountability, or attribution to real human sources;</li>
        <li>If an article relies heavily on AI-generated visuals or experimental media, we aim to label it clearly where misleading a reader would otherwise be possible.</li>
      </ul>

      <h2>8. Use of Images &amp; Multimedia</h2>
      <p>We aim to use original artwork (including custom editorial SVG illustrations), self-produced photography, properly licensed stock, or attributed third-party media used appropriately. Captions should reflect what an image actually shows and must not mislead readers through manipulated or out-of-context visuals.</p>

      <h2>9. Avoidance of Misleading Headlines</h2>
      <p>Headlines and social previews should accurately reflect the substance of the article beneath them. We avoid deceptive clickbait, exaggerated urgency, or promises that the body of the piece does not deliver.</p>

      <h2>10. Ethical Reporting &amp; Accountability</h2>
      <p>We do not plagiarize, conceal conflicts of interest, or quietly bury meaningful mistakes. If an article contains a factual error, we address it openly under our <a href="../corrections-policy/">Corrections Policy</a>. Readers can share editorial feedback via our <a href="../contact/">Contact Us</a> page.</p>
    `
  },

  "corrections-policy": {
    kicker: "Standards",
    title: "Corrections Policy",
    seoTitle: "Corrections Policy — Meridian Magazine",
    metaDesc: "How readers can report errors to Meridian Magazine, how corrections are reviewed, and how minor edits and significant factual updates are communicated.",
    lead: "Even careful newsrooms occasionally make mistakes. When Meridian Magazine gets something wrong, our responsibility is to verify the issue quickly, fix it honestly, and be transparent with readers.",
    showLegalNotice: false,
    body: `
      <h2>1. Our Commitment</h2>
      <p>Prompt, visible corrections strengthen editorial credibility. We do not silently rewrite significant factual errors to pretend they never happened.</p>

      <h2>2. How Readers Can Report an Error</h2>
      <p>If you notice a factual mistake, misspelled name, incorrect date, broken link, misattributed quote, or outdated statistic, please reach out through:</p>
      <ul>
        <li><strong>Email:</strong> ${EMAIL_PLACEHOLDER("Corrections Email")}</li>
        <li><strong>Direct contact:</strong> Our <a href="../contact/">Contact Us</a> page (including direct WhatsApp enquiry access).</li>
      </ul>
      <p>Please include the <strong>article title and URL</strong>, the <strong>exact passage</strong> you believe is incorrect, what you believe the accurate information is, and any <strong>official link or supporting source</strong> that helps verify the fix.</p>

      <h2>3. How Corrections Are Reviewed</h2>
      <ol>
        <li><strong>Receipt &amp; triage:</strong> Reports concerning factual accuracy, names, legal sensitivity, or defamatory risk are prioritized ahead of minor stylistic notes.</li>
        <li><strong>Independent verification:</strong> An editor checks the claim against primary records, original reporting notes, or authoritative sources.</li>
        <li><strong>Decision:</strong> If an error is confirmed, the article is updated promptly — both in its standalone source file and in the rebuilt static page and homepage archive.</li>
      </ol>

      <h2>4. How Minor vs. Significant Changes Are Handled</h2>
      <ul>
        <li><strong>Minor typos &amp; formatting fixes:</strong> Spelling, punctuation, broken links, or small layout errors may be corrected directly without a formal editor's note when they do not alter the meaning of the article.</li>
        <li><strong>Factual corrections:</strong> Errors involving names, titles, dates, numbers, locations, release details, credits, or factual claims receive a clear correction note at the top or bottom of the article stating what was corrected and when.</li>
        <li><strong>Clarifications &amp; updates:</strong> When an originally accurate report becomes outdated because of new developments (for example, a postponed release or updated industry statement), we add a dated <em>Update</em> note explaining the new context.</li>
        <li><strong>Retractions:</strong> If a published piece is found to be fundamentally unreliable or based on false information, it will be retracted or replaced with a transparent editor's note explaining why it was withdrawn.</li>
      </ul>

      <h2>5. Syndicated &amp; Social Previews</h2>
      <p>When a major factual error is corrected on Meridian Magazine, we also make reasonable efforts to update or clarify related posts on our official social media channels where feasible.</p>
    `
  },

  "cookie-policy": {
    kicker: "Legal & Data",
    title: "Cookie Policy",
    seoTitle: "Cookie Policy — Meridian Magazine",
    metaDesc: "Learn what cookies are, what browser storage Meridian Magazine actually uses (localStorage and service worker cache), third-party services, and how to manage cookies.",
    lead: "This Cookie Policy explains cookies, browser storage technologies, what Meridian Magazine actually uses today, and how you can control or clear them in your browser.",
    showLegalNotice: true,
    body: `
      <h2>1. What Cookies Are</h2>
      <p>Cookies are small text files stored in your web browser when you visit a website. They help websites remember preferences, keep sessions signed in, measure traffic, or display relevant advertising. Alongside cookies, modern browsers also support technologies such as <code>localStorage</code> and offline Service Worker caches.</p>

      <h2>2. What Is Actually Active on Meridian Magazine (${REVIEW_DATE})</h2>
      <p>We want to be transparent and avoid claiming cookies exist when they do not. Based on inspection of Meridian Magazine's live public codebase:</p>
      <div class="info-table-wrap">
        <table class="info-table">
          <thead>
            <tr>
              <th>Technology / Category</th>
              <th>Current Status</th>
              <th>Purpose</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>First-party cookies</strong></td>
              <td>Not set by our public reader scripts</td>
              <td>Meridian Magazine's reader site does not directly write first-party HTTP or JavaScript cookies.</td>
            </tr>
            <tr>
              <td><strong>Essential localStorage</strong> (<code>meridian_saved_articles_v1</code>)</td>
              <td>Active</td>
              <td>Saves the articles you manually bookmark in your browser's Saved Reading List.</td>
            </tr>
            <tr>
              <td><strong>Service Worker cache</strong> (<code>sw.js</code>)</td>
              <td>Active</td>
              <td>Caches pages, stylesheets, images, and icons locally so the site loads quickly and supports offline reading.</td>
            </tr>
            <tr>
              <td><strong>First-party analytics session storage</strong></td>
              <td>Used only while analytics is configured</td>
              <td>A temporary random ID in <code>sessionStorage</code> groups page views within a tab session. It is not a cookie and is not retained after that session ends.</td>
            </tr>
            <tr>
              <td><strong>Analytics cookies</strong></td>
              <td>None</td>
              <td>Meridian does not set analytics cookies or load third-party analytics scripts.</td>
            </tr>
            <tr>
              <td><strong>Advertising cookies</strong></td>
              <td>Verification tag only (no live ad script embedded)</td>
              <td>Pages include a Google AdSense account meta tag (<code>ca-pub-3140022125658069</code>). If live Google AdSense ads are enabled in the future, Google and its partners may place advertising cookies subject to consent settings and Google's policies.</td>
            </tr>
            <tr>
              <td><strong>Third-party services</strong></td>
              <td>Active on user action</td>
              <td>Submitting the newsletter form communicates with Formspree; clicking external social links opens third-party platforms that set their own cookies.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>3. Essential, Analytics, Advertising &amp; Third-Party Cookies Explained</h2>
      <ul>
        <li><strong>Essential storage / cookies:</strong> Necessary for core site features you request, such as remembering your Saved Reading List locally or caching pages for offline reading.</li>
        <li><strong>Analytics:</strong> When configured, Meridian's first-party service counts aggregate page views using temporary session storage. It does not set analytics cookies.</li>
        <li><strong>Advertising cookies:</strong> Used by ad networks (such as Google AdSense, if enabled) to serve, cap, measure, or personalize ads.</li>
        <li><strong>Third-party cookies:</strong> May be placed by external services or websites you interact with after leaving Meridian Magazine (such as YouTube, TikTok, Instagram, Facebook, Telegram, WhatsApp, or X).</li>
      </ul>

      <h2>4. Managing Preferences &amp; Browser Controls</h2>
      <p>Meridian's first-party analytics uses temporary session storage and does not set cookies. Whether any notice or consent is required can depend on where visitors are located; this general policy is not legal advice. You can manage or clear cookies, <code>localStorage</code>, session storage, and Service Worker caches in your browser:</p>
      <ul>
        <li><strong>Google Chrome:</strong> Settings &rarr; Privacy and security &rarr; Third-party cookies / Delete browsing data.</li>
        <li><strong>Safari (iPhone, iPad &amp; Mac):</strong> Settings &rarr; Safari &rarr; Advanced / Clear History and Website Data.</li>
        <li><strong>Mozilla Firefox:</strong> Settings &rarr; Privacy &amp; Security &rarr; Cookies and Site Data.</li>
        <li><strong>Microsoft Edge:</strong> Settings &rarr; Cookies and site permissions &rarr; Manage and delete cookies and site data.</li>
      </ul>
      <p>Clearing site data in your browser will also clear your locally saved Meridian Magazine reading list and any temporary analytics session identifier.</p>

      <h2>5. Updates &amp; Contact</h2>
      <p>If analytics behavior, live ad scripts, or preference controls change, we will update this Cookie Policy and our <a href="../privacy-policy/">Privacy Policy</a>. Questions can be sent via our <a href="../contact/">Contact Us</a> page.</p>
    `
  },

  "advertising-policy": {
    kicker: "Transparency",
    title: "Advertising and Affiliate Disclosure Policy",
    seoTitle: "Advertising & Affiliate Disclosure Policy — Meridian Magazine",
    metaDesc: "Learn how Meridian Magazine handles advertising partnerships, sponsored content, affiliate links, paid promotions, disclosure labels, and editorial independence.",
    lead: "Meridian Magazine is committed to being transparent about how the publication may be funded and ensuring commercial relationships never compromise our readers' trust.",
    showLegalNotice: true,
    body: `
      <h2>1. Transparency Notice</h2>
      <p>Public pages of Meridian Magazine include a Google AdSense verification meta tag (<code>ca-pub-3140022125658069</code>), and our sister channel DLUPDAZ invites direct advertising enquiries via WhatsApp. We do <strong>not</strong> claim any active exclusive brand sponsorships, agency deals, or affiliate programmes unless explicitly disclosed on the relevant article or campaign.</p>

      <h2>2. Advertising Partnerships &amp; Display Ads</h2>
      <p>Meridian Magazine may display automated or direct-sold advertisements (for example, through Google AdSense or vetted direct advertisers) to help support free access to our reporting and essays. Acceptance of an advertisement does not constitute an editorial endorsement of the advertised product, artist, service, or company.</p>

      <h2>3. Sponsored Content &amp; Paid Promotions</h2>
      <p>Whenever an article, feature, release spotlight, video, or social post is paid for, sponsored, or published under a commercial agreement:</p>
      <ul>
        <li>It will be clearly labelled at the top with a visible disclosure such as <strong>"Sponsored"</strong>, <strong>"Paid Partnership"</strong>, or <strong>"Promoted Feature"</strong>;</li>
        <li>Sponsored material will remain visually and editorially distinguishable from independent Meridian Magazine journalism;</li>
        <li>We reserve the right to reject promotions involving deceptive claims, unsafe products, unlawful activity, or content that conflicts with our reader standards.</li>
      </ul>

      <h2>4. Affiliate Links</h2>
      <p>If Meridian Magazine ever includes affiliate links (links where the publication may earn a small commission if you make a qualifying purchase, typically at no extra cost to you), we will disclose that relationship clearly near the top of the relevant page or alongside the recommendation. Affiliate commissions never guarantee positive reviews or favourable coverage.</p>

      <h2>5. Editorial Independence</h2>
      <p>Commercial teams, advertisers, sponsors, PR agencies, labels, and affiliate partners do <strong>not</strong> have approval over our independent reporting, criticism, rankings, or editorial conclusions. Our editorial decisions follow the standards set out in our <a href="../editorial-policy/">Editorial Policy</a>.</p>

      <h2>6. Advertiser Relationships &amp; Conflicts of Interest</h2>
      <p>If an independent article covers an entity with which Meridian Magazine has a known material commercial relationship, we aim to disclose that connection clearly to readers so they can weigh the context fairly.</p>

      <h2>7. Advertising Enquiries</h2>
      <p>For media kits, banner placements, or partnership discussions, visit our <a href="../contact/">Contact Us</a> page, reach us directly via <a href="${WHATSAPP_DIRECT_URL}" target="_blank" rel="noopener noreferrer">WhatsApp (+234 901 138 8515)</a>, or use: ${EMAIL_PLACEHOLDER("Advertising Email")}.</p>
    `
  },

  "accessibility": {
    kicker: "Accessibility",
    title: "Accessibility Statement",
    seoTitle: "Accessibility Statement — Meridian Magazine",
    metaDesc: "Read Meridian Magazine's commitment to digital accessibility across desktop, tablet, and mobile devices, inclusive design features, known limitations, and feedback options.",
    lead: "Meridian Magazine is committed to ensuring that our reporting, essays, and website information are welcoming, readable, and accessible to as many people as possible across desktop computers, tablets, and mobile devices.",
    showLegalNotice: false,
    body: `
      <h2>1. Our Commitment</h2>
      <p>We believe independent journalism should be easy to read regardless of device size, connection speed, or assistive technology. As our website grows, we strive to follow practical web accessibility principles inspired by the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA — though we do not claim formal third-party accessibility certification.</p>

      <h2>2. Accessibility Features Implemented</h2>
      <ul>
        <li><strong>Semantic HTML structure:</strong> Proper landmark regions (<code>header</code>, <code>nav</code>, <code>main</code>, <code>footer</code>), logical heading order (one <code>H1</code> per page followed by structured <code>H2</code>/<code>H3</code> sections), and readable breadcrumbs.</li>
        <li><strong>Responsive layouts:</strong> Pages adapt cleanly across Android phones, iPhones, tablets, laptops, and wide desktop screens without horizontal clipping.</li>
        <li><strong>Readable typography &amp; contrast:</strong> High-contrast ink on warm paper backgrounds, generous line spacing, and scalable font sizing — including <strong>A&minus; / A+</strong> text-size controls inside the homepage article reader.</li>
        <li><strong>Keyboard navigation:</strong> Visible focus outlines on links and buttons, plus quick keyboard archive search (<code>/</code>) and Escape handling in modals.</li>
        <li><strong>Screen-reader labels:</strong> Descriptive <code>aria-label</code> attributes on icon buttons, navigation regions, and external social media links, plus alternative text on editorial images.</li>
      </ul>

      <h2>3. Ongoing Efforts &amp; Known Limitations</h2>
      <p>Because Meridian Magazine publishes evolving editorial content and connects to external platforms, some limitations may occasionally occur:</p>
      <ul>
        <li>Some older or third-party embedded visuals and social platforms outside our control may not offer full assistive-technology compatibility;</li>
        <li>As new articles are added, editorial contributors are encouraged to supply clear alt text, clean heading hierarchy, and descriptive link labels.</li>
      </ul>

      <h2>4. Feedback &amp; Contact</h2>
      <p>If you experience any barrier while reading Meridian Magazine, navigating menus, or accessing information on desktop, tablet, or mobile, please let us know so we can work to fix it:</p>
      <ul>
        <li><strong>Email:</strong> ${EMAIL_PLACEHOLDER("Accessibility Email")}</li>
        <li><strong>Direct contact:</strong> Reach out through our <a href="../contact/">Contact Us</a> page or via <a href="${WHATSAPP_DIRECT_URL}" target="_blank" rel="noopener noreferrer">WhatsApp</a>.</li>
      </ul>
      <p>Please include the page URL, the device/browser or assistive tool you are using, and a brief description of the problem so we can reproduce and address it efficiently.</p>
    `
  }
};

function renderPage(page) {
  const content = CONTENT_BY_SLUG[page.slug];
  if (!content) throw new Error(`Missing content for slug: ${page.slug}`);

  const canonical = `${SITE_URL}${page.slug}/`;
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: page.navLabel, item: canonical }
    ]
  };

  const sidebarLinks = INFO_PAGES.map((item) => {
    const cls = item.slug === page.slug ? ` class="is-current" aria-current="page"` : "";
    return `<li><a href="../${item.slug}/"${cls}>${item.navLabel}</a></li>`;
  }).join("\n            ");

  const legalNoticeHtml = content.showLegalNotice
    ? `<aside class="legal-notice" role="note"><strong>General Policy &amp; Legal Review Notice:</strong> This document is drafted as a general website policy for Meridian Magazine with Nigerian and applicable international privacy and copyright considerations in mind. It does not constitute legal advice and should receive appropriate qualified legal review before being treated as legally final.</aside>`
    : "";

  const isAbout = page.slug === "about";
  const isContact = page.slug === "contact";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta name="google-adsense-account" content="${ADSENSE_ACCOUNT}">
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${content.seoTitle}</title>
  <meta name="description" content="${content.metaDesc}" />
  <link rel="canonical" href="${canonical}" />
  <meta name="theme-color" content="#fafaf7" />
  <link rel="icon" type="image/png" sizes="192x192" href="../icons/icon-192.png" />
  <link rel="apple-touch-icon" sizes="180x180" href="../icons/apple-touch-icon.png" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="${SITE_NAME}" />
  <meta property="og:title" content="${content.seoTitle}" />
  <meta property="og:description" content="${content.metaDesc}" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:image" content="${SITE_URL}icons/icon-192.png" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="${content.seoTitle}" />
  <meta name="twitter:description" content="${content.metaDesc}" />
  <link rel="stylesheet" href="../assets/info.css" />
  <script type="application/ld+json">
${JSON.stringify(breadcrumbSchema, null, 2)}
  </script>
</head>
<body>
  <div class="utility-bar">
    <div class="container utility-bar__inner">
      <div class="utility-bar__meta">
        <span>Information &amp; Legal Centre</span>
        <span class="utility-bar__dot" aria-hidden="true"></span>
        <span>Updated ${REVIEW_DATE}</span>
      </div>
      <div class="utility-bar__actions">
        <a class="utility-link" href="../">&larr; Home</a>
        <a class="utility-link" href="../about/"${isAbout ? ` aria-current="page"` : ""}>About Us</a>
        <a class="utility-link" href="../contact/"${isContact ? ` aria-current="page"` : ""}>Contact Us</a>
      </div>
    </div>
  </div>

  <header class="masthead" role="banner">
    <div class="container">
      <a class="masthead__brand" href="../" aria-label="Meridian Magazine Home">Meridian</a>
      <p class="masthead__tagline">Independent coverage of music, entertainment, technology, AI, business, and digital culture.</p>
    </div>
  </header>

  <nav class="page-nav" aria-label="Primary navigation">
    <div class="container page-nav__inner">
      <a class="nav-link" href="../">Home</a>
      <a class="nav-link" href="../?category=Culture">Culture</a>
      <a class="nav-link" href="../?category=Technology">Technology</a>
      <a class="nav-link" href="../?category=Sports">Sports</a>
      <a class="nav-link" href="../?category=Design">Design</a>
      <a class="nav-link" href="../?category=Essays">Essays</a>
      <span class="nav-divider" aria-hidden="true"></span>
      <a class="nav-link${isAbout ? " is-active" : ""}" href="../about/"${isAbout ? ` aria-current="page"` : ""}>About Us</a>
      <a class="nav-link${isContact ? " is-active" : ""}" href="../contact/"${isContact ? ` aria-current="page"` : ""}>Contact Us</a>
    </div>
  </nav>

  <main class="info-main">
    <div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <ol>
          <li><a href="../">Home</a></li>
          <li><span>Information &amp; Policies</span></li>
          <li aria-current="page">${page.navLabel}</li>
        </ol>
      </nav>

      <div class="info-layout">
        <article class="info-article">
          <span class="info-kicker">${content.kicker}</span>
          <h1 class="info-title">${content.title}</h1>
          <p class="info-lead">${content.lead}</p>
          <div class="info-meta">
            <span><strong>Publication:</strong> ${SITE_NAME}</span>
            <span><strong>Published / Reviewed:</strong> <time datetime="${REVIEW_ISO}">${REVIEW_DATE}</time></span>
            <span><a href="../">&larr; Back to Homepage</a></span>
          </div>
          ${legalNoticeHtml}
          <div class="info-prose">
            ${content.body}
          </div>
        </article>

        <aside class="info-sidebar" aria-label="Information and policies menu">
          <h2>Information &amp; Policies</h2>
          <ul class="policy-nav">
            ${sidebarLinks}
          </ul>
          <a class="sidebar-home" href="../">&larr; Return to Meridian Magazine</a>
        </aside>
      </div>
    </div>
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <h3 class="footer-brand">Meridian</h3>
          <p class="footer-desc">
            Independent reporting, explainers, and essays on Afrobeats, music, entertainment, technology, AI, business, and digital culture.
          </p>
          <span class="footer-social-label">Follow Meridian Magazine</span>
          ${renderSocialIconsRow()}
        </div>
        <div class="footer-col">
          <h4>Sections</h4>
          <ul class="footer-links">
            <li><a href="../?category=Sports">Sports</a></li>
            <li><a href="../?category=Design">Design</a></li>
            <li><a href="../?category=Culture">Culture</a></li>
            <li><a href="../?category=Technology">Technology</a></li>
            <li><a href="../?category=Science">Science</a></li>
            <li><a href="../?category=Travel">Travel</a></li>
            <li><a href="../?category=Essays">Essays</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Publication</h4>
          <ul class="footer-links">
            <li><a href="../">Homepage</a></li>
            <li><a href="../about/">About Us</a></li>
            <li><a href="../contact/">Contact Us</a></li>
            <li><a href="../#newsletterSection">Weekly Newsletter</a></li>
            <li><a href="../admin/">Post Editor</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Information &amp; Policies</h4>
          <ul class="footer-links footer-links--two-col">
            ${renderPolicyFooterLinks("../", false)}
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>&copy; 2027 ${SITE_NAME}</span>
        <span>Independent Digital Publication &middot; Last reviewed ${REVIEW_DATE}</span>
      </div>
    </div>
  </footer>
  <script src="../assets/analytics.js" defer></script>
</body>
</html>
`;
}

function main() {
  for (const page of INFO_PAGES) {
    const dir = path.join(ROOT, page.slug);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), renderPage(page), "utf8");
  }
  console.log(`Generated ${INFO_PAGES.length} Information & Policies pages.`);
}

main();
