// Page content for scripts/build-site.mjs. Facts come from PROJECT.md "Confirmed Information"
// (the real trooperusa.com, reworded). Do not add stats, clients or claims that aren't there.

// ---------------------------------------------------------------- icons (24px stroke)
const P = {
  shield: '<path d="M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/>',
  users: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.2c2.8.4 5 2.8 5 5.8"/>',
  heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.7 1.8 1.8.7-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7z"/>',
  floor: '<path d="M3 17l9 4 9-4"/><path d="M3 12l9 4 9-4"/><path d="M3 7l9 4 9-4-9-4z"/>',
  drop: '<path d="M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11z"/>',
  window: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M12 3v18M4 12h16"/>',
  flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3"/><path d="M7.5 15h9"/>',
  wrench: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
  building: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1"/>',
  road: '<path d="M8 3L4 21M16 3l4 18M12 5v2M12 11v2M12 17v2"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3"/>',
  idcard: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M6 16c.6-1.4 1.7-2 3-2s2.4.6 3 2M14 10h4M14 13h3"/>',
  car: '<path d="M5 16l1.5-5A2 2 0 0 1 8.4 9.5h7.2a2 2 0 0 1 1.9 1.5L19 16"/><rect x="3" y="15" width="18" height="4" rx="1"/><circle cx="7" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/>',
  plane: '<path d="M10 14l-6 2v-2l6-4V5a2 2 0 0 1 4 0v5l6 4v2l-6-2v4l2 1.5V21l-4-1-4 1v-1.5L10 18z"/>',
  landmark: '<path d="M3 21h18M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 10l9-6 9 6z"/>',
  factory: '<path d="M3 21V10l6 4V10l6 4V6l6 3v12z"/><path d="M7 17h2M12 17h2M17 17h1"/>',
  cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5"/>',
  medical: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M12 8v8M8 12h8"/>',
  hardhat: '<path d="M3 18h18M5 18v-3a7 7 0 0 1 14 0v3"/><path d="M10 8V5h4v3"/>',
  store: '<path d="M4 10v10h16V10"/><path d="M3 10l2-6h14l2 6z"/><path d="M10 20v-5h4v5"/>',
  phone: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
  pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
  chart: '<path d="M4 20V4M4 20h16"/><path d="M8 16v-4M12 16V8M16 16v-6"/>',
  camera: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7l2-3h4l2 3"/><circle cx="12" cy="13" r="3.5"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  route: '<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h6a3 3 0 0 0 0-6h-4a3 3 0 0 1 0-6h6"/>',
  star: '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
  medal: '<circle cx="12" cy="15" r="5"/><path d="M8.5 11L6 3h4l2 5 2-5h4l-2.5 8"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 13h18"/>',
  wallet: '<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18M16 15h2"/>',
  book: '<path d="M4 4h7a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4z"/><path d="M20 4h-7a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h7z"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  leaf: '<path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15"/><path d="M5 19l7-7"/>',
  volume: '<path d="M4 10v4h4l5 4V6L8 10z"/><path d="M16 9.5a4 4 0 0 1 0 5"/>',
  box: '<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',
  cog: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
};
const icon = (name, cls = "card-icon") => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[name]}</svg>`;
const ARROW = '<svg class="arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';

// ---------------------------------------------------------------- building blocks
const pageHero = ({ eyebrow, title, lede, image, crumb }) => `
  <section class="page-hero">
    <div class="page-hero-photo" style="background-image: url('assets/images/${image}')" aria-hidden="true"></div>
    <div class="wrap">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span aria-hidden="true">/</span>${crumb ? `<span>${crumb}</span><span aria-hidden="true">/</span>` : ""}<span aria-current="page">${title}</span></nav>
      <p class="eyebrow eyebrow--light">${eyebrow}</p>
      <h1>${title}</h1>
      <p class="page-hero-lede">${lede}</p>
    </div>
  </section>`;

const sectionHead = ({ eyebrow, title, intro, light = false }) => `
      <div class="section-head">
        <p class="eyebrow${light ? " eyebrow--light" : ""}">${eyebrow}</p>
        <h2>${title}</h2>
        ${intro ? `<p class="section-intro">${intro}</p>` : ""}
      </div>`;

const cards = (items, cols = 3) => `
      <ul class="card-grid card-grid--${cols}">
${items.map((c) => `        <li class="card${c.href ? " card--link" : ""}">
          ${icon(c.icon)}
          <h3>${c.href ? `<a href="${c.href}">${c.title}</a>` : c.title}</h3>
          <p>${c.text}</p>
          ${c.href ? `<span class="card-more">${c.more || "Learn more"} ${ARROW}</span>` : ""}
        </li>`).join("\n")}
      </ul>`;

// Home "What We Do" cards: photo top fading into a dark navy body, red icon badge beside
// the title, divider, check list, solid red button (matches the user's 2026-10-22 mockup).
const CHECK_SVG = '<svg class="svc-card__check-svg" viewBox="0 0 16 16" aria-hidden="true"><path d="M12.4 4.4a.75.75 0 0 1 0 1.06l-5.5 5.5a.75.75 0 0 1-1.06 0l-2.25-2.25a.75.75 0 1 1 1.06-1.06l1.72 1.72 4.97-4.97a.75.75 0 0 1 1.06 0z"/></svg>';
const SVC_ICONS = {
  building: '<path d="M5 21V4.5A1.5 1.5 0 0 1 6.5 3h7A1.5 1.5 0 0 1 15 4.5V9h2.5A1.5 1.5 0 0 1 19 10.5V21h1a.75.75 0 0 1 0 1.5H4A.75.75 0 0 1 4 21zm3-14v2h2V7zm4 0v2h2V7zM8 11v2h2v-2zm4 0v2h2v-2zm4 2v2h1.5v-2zm-8 2v2h2v-2zm4 0v2h2v-2zm4 2v2h1.5v-2zm-6.5 2.5V21h3v-2.5z"/>',
  drop: '<path d="M12 2.5c.3 0 .6.14.79.39C14.4 5 19 11.06 19 15a7 7 0 0 1-14 0c0-3.94 4.6-10 6.21-12.11A1 1 0 0 1 12 2.5zm-3.2 12.3a.9.9 0 0 0-1.8.1A5 5 0 0 0 12 20a.9.9 0 0 0 0-1.8 3.2 3.2 0 0 1-3.2-3.4z"/>',
  users: '<path d="M12 4.5a3.25 3.25 0 1 1 0 6.5 3.25 3.25 0 0 1 0-6.5zM5.5 7a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zm13 0a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM12 12.5c3.3 0 6 2.2 6 5v1.25c0 .41-.34.75-.75.75H6.75a.75.75 0 0 1-.75-.75V17.5c0-2.8 2.7-5 6-5zM4.7 13.4a6.6 6.6 0 0 0-.2 4.1v1H1.75A.75.75 0 0 1 1 17.75v-.75c0-1.9 1.6-3.4 3.7-3.6zm14.6 0c2.1.2 3.7 1.7 3.7 3.6v.75c0 .41-.34.75-.75.75H19.5v-1a6.6 6.6 0 0 0-.2-4.1z"/>',
};
const svcCards = (items) => `
      <ul class="svc-grid">
${items.map((c) => `        <li class="svc-card">
          <div class="svc-card__media"><img src="assets/images/${c.image}" alt="" loading="lazy" width="1280" height="720" style="object-position: ${c.pos || "center"}"></div>
          <div class="svc-card__head">
            <span class="svc-card__badge"><svg viewBox="0 0 24 24" aria-hidden="true">${SVC_ICONS[c.icon]}</svg></span>
            <div>
              <h3 class="svc-card__title">${c.title}</h3>
              <p class="svc-card__paragraph">${c.text}</p>
            </div>
          </div>
          <hr class="svc-card__line">
          <ul class="svc-card__list">
${c.list.map((t) => `            <li class="svc-card__list-item"><span class="svc-card__check">${CHECK_SVG}</span><span>${t}</span></li>`).join("\n")}
          </ul>
          <a class="svc-card__button" href="${c.href}">Explore ${c.title} ${ARROW}</a>
        </li>`).join("\n")}
      </ul>`;

const checklist = (items, dark = false) => `
      <ul class="checklist${dark ? " checklist--dark" : ""}">
${items.map((t) => `        <li>${icon("check", "check-icon")}<span>${t}</span></li>`).join("\n")}
      </ul>`;

const steps = (items) => `
      <ol class="steps">
${items.map((s, i) => `        <li class="step">
          <span class="step-num">${String(i + 1).padStart(2, "0")}</span>
          <h3>${s.title}</h3>
          <p>${s.text}</p>
        </li>`).join("\n")}
      </ol>`;

const stats = (items) => `
      <ul class="stats">
${items.map((s) => `        <li class="stat"><span class="stat-value">${s.value}</span><span class="stat-label">${s.label}</span></li>`).join("\n")}
      </ul>`;

const split = ({ image, alt, body, reverse = false }) => `
      <div class="split${reverse ? " split--reverse" : ""}">
        <div class="split-body">${body}
        </div>
        <figure class="split-media"><img src="assets/images/${image}" alt="${alt}" loading="lazy" width="1280" height="720"></figure>
      </div>`;

const section = (inner, tone = "light", id = "") =>
  `\n  <section class="section section--${tone}"${id ? ` id="${id}"` : ""}>\n    <div class="wrap">${inner}\n    </div>\n  </section>`;

const ctaBand = (title = "Ready for a facility partner you don't have to manage?", text = "Tell us about your building and we'll put together a cleaning and staffing plan around it.", actions = null) => `
  <section class="cta-band">
    <div class="wrap cta-inner">
      <div>
        <h2>${title}</h2>
        <p>${text}</p>
      </div>
      <div class="cta-actions">
        ${actions || `<a class="btn btn-primary" href="get-a-quote.html">Get a Quote ${ARROW}</a>
        <a class="btn btn-outline-light" href="tel:+14802468016">Call (480) 246-8016</a>`}
      </div>
    </div>
  </section>`;

// facts reused on several pages
const SCREENING = [
  "E-Verify employment eligibility and I-9 compliance",
  "Criminal background and driving-record checks",
  "Drug screening before placement",
  "Minimum age of 20 for every team member",
  "Professional uniforms on every shift",
  "Direct W-2 employees, never 1099 subcontractors",
];
const TECH = [
  { icon: "phone", title: "Smartphone timekeeping", text: "Staff clock in and out on their phones, with location verification so you know the right people are on site." },
  { icon: "bell", title: "Real-time alerts", text: "Automatic alerts for no-shows, late arrivals and early departures, so coverage gaps get fixed before they become problems." },
  { icon: "camera", title: "Photo-documented inspections", text: "Janitorial inspections are documented with photos and can be reviewed online as they happen." },
  { icon: "chart", title: "Online performance reporting", text: "Performance reports available online and exportable to Excel or PDF for your own records." },
  { icon: "calendar", title: "Automated scheduling", text: "Jobs and work orders are scheduled automatically, keeping recurring and one-off work on track." },
  { icon: "route", title: "Automated mileage tracking", text: "Travel between sites is tracked automatically for accurate, transparent billing." },
];
const CERTS = [
  "Veteran Certification",
  "National Veteran Business Development Council",
  "Houston Minority Supplier Development Council",
  "Southwest Minority Supplier Development Council",
  "Pacific Southwest Minority Supplier Development Council",
  "Associated Minority Contractors of America",
  "Arizona Chamber of Commerce",
  "DBE Certificate",
  "SBE Notification",
];
const OFFICES = [
  ["Arizona", "Phoenix (headquarters) &middot; Tucson"],
  ["Texas", "Houston &middot; Dallas &middot; Austin &middot; San Antonio"],
  ["New Mexico", "Albuquerque"],
  ["Nevada", "Las Vegas"],
  ["Utah, Colorado &amp; Oklahoma", "Regional coverage"],
];

// ---------------------------------------------------------------- pages
export const pages = [];
const page = (p) => pages.push(p);

// ================================================================ HOME
page({
  file: "index.html", section: null, scripts: ["js/hero.js"],
  title: "TrooperUSA | Commercial Janitorial Staffing",
  description: "Veteran-owned commercial janitorial services, pressure washing and managed staffing across the Southwest.",
  body: `
  <!-- Hero: the full 16:9 video frame directly below the nav, brand-graded, with a black
       left-to-right fade and the headline on the dark left side. On narrow screens the text
       stacks below the video instead (the 16:9 strip is too short to hold it). The poster
       (first frame) shows while loading, on failure, and for reduced-motion visitors. -->
  <section class="hero" aria-labelledby="hero-title">
    <div class="hero-media">
      <video class="hero-video" autoplay muted loop playsinline preload="auto"
             poster="assets/images/hero-poster.jpg" aria-hidden="true">
        <source src="assets/videos/hero-trooper.mp4" type="video/mp4">
      </video>
      <div class="hero-grade" aria-hidden="true"></div>
      <div class="hero-scrim" aria-hidden="true"></div>
      <div class="hero-blend" aria-hidden="true"></div>
    </div>

    <div class="hero-content">
      <div class="wrap">
        <p class="hero-eyebrow">Veteran-Owned &middot; Facility Services &amp; Managed Staffing</p>
        <h1 class="hero-title" id="hero-title">Excellence in Every Operation.</h1>
        <p class="hero-lede">Professional facility services and managed staffing built on reliability, discipline, and results.</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#services">Explore Our Services ${ARROW}</a>
          <a class="btn btn-outline-light" href="get-a-quote.html">Request a Quote</a>
        </div>
      </div>
    </div>
  </section>

  <!-- Mission: the company's own mission statement (exact wording), plus three pillars
       drawn from it. Light section after the dark hero. -->
  <section class="mission" id="mission" aria-labelledby="mission-title">
    <div class="wrap">
      <p class="eyebrow" id="mission-title">Our Mission</p>
      <blockquote class="mission-statement">
        <p>To provide high-quality, dependable janitorial services to our customers while maintaining a work environment that attracts and retains the most skilled employees while ensuring that all associates are treated with respect and dignity.</p>
      </blockquote>

      <ul class="pillars">
        <li class="pillar">
          ${icon("shield", "pillar-icon")}
          <h3>Dependable Service</h3>
          <p>High-quality janitorial care your facility can count on, shift after shift.</p>
        </li>
        <li class="pillar">
          ${icon("users", "pillar-icon")}
          <h3>Skilled, Retained Teams</h3>
          <p>A workplace that attracts and keeps the best people, so your crew knows your building.</p>
        </li>
        <li class="pillar">
          ${icon("heart", "pillar-icon")}
          <h3>Respect &amp; Dignity</h3>
          <p>Every associate is treated with respect, and it shows in the work they deliver.</p>
        </li>
      </ul>
    </div>
  </section>
${section(`${sectionHead({ eyebrow: "What We Do", title: "Three services. One accountable partner.", intro: "From the daily clean to the people who deliver it, Trooper USA covers your facility under one team and one point of contact." })}
${svcCards([
  { title: "Commercial Cleaning", href: "commercial-cleaning.html", icon: "building", image: "photo-lobby.jpg", pos: "center 40%",
    text: "Daily janitorial care and deep cleaning from a trained, supervised team.",
    list: ["Complete floor care programs", "Restroom sanitation", "Deep cleaning &amp; window cleaning"] },
  { title: "Pressure Washing", href: "pressure-washing.html", icon: "drop", image: "photo-golden-entrance.jpg", pos: "70% 45%",
    text: "Your property's exterior, restored and kept clean.",
    list: ["Entrances &amp; building exteriors", "Walkways &amp; sidewalks", "Parking lot sweeping"] },
  { title: "Managed Staffing", href: "managed-staffing.html", icon: "users", image: "photo-uniform.jpg", pos: "center 30%",
    text: "We recruit, screen, train and manage your custodial workforce.",
    list: ["Screened, uniformed W-2 employees", "71% turnover vs. a 300% industry average", "Supervisors &amp; leads on every account"] },
])}`, "light svc-section", "services")}
${ctaBand()}`,
});

// ================================================================ SERVICES
page({
  file: "commercial-cleaning.html", section: "services",
  title: "Commercial Cleaning | TrooperUSA",
  description: "Daily janitorial service, complete floor care, restroom sanitation, deep cleaning and facility upkeep from a trained, supervised Trooper USA team.",
  body: `${pageHero({ eyebrow: "Services", crumb: "Services", title: "Commercial Cleaning", image: "photo-lobby.jpg",
    lede: "Day-to-day janitorial care, floor programs and deep cleaning, delivered by a trained, supervised Trooper USA team that knows your building." })}
${section(`${sectionHead({ eyebrow: "What's Included", title: "Everything your facility needs to stay clean", intro: "Build a program around your building, your hours and your standards. Every service is performed by Trooper USA employees, not subcontractors." })}
${cards([
  { icon: "floor", title: "Complete Floor Care", text: "Daily service and route cleaning, scrub &amp; recoat, strip &amp; wax, carpet extraction, concrete polishing, grinding &amp; sealing, and porter services." },
  { icon: "sparkle", title: "Restroom Sanitation", text: "Thorough cleaning and sanitizing of restrooms, fixtures and high-touch surfaces on a schedule that fits your traffic." },
  { icon: "clipboard", title: "Department Deep Cleaning", text: "Scheduled top-to-bottom cleaning of individual departments and areas, beyond the daily routine." },
  { icon: "window", title: "Window Cleaning", text: "Interior and exterior glass kept clear, from lobby entrances to office partitions." },
  { icon: "flask", title: "Clean Room Service", text: "Cleaning for controlled environments, backed by leadership experience in high-tech and semiconductor facilities." },
  { icon: "wrench", title: "Facility Upkeep", text: "Equipment maintenance, light bulb replacement and light maintenance, handled by the same team." },
])}`)}
${section(split({ image: "photo-uniform.jpg", alt: "Trooper USA team member in uniform", body: `
          ${sectionHead({ eyebrow: "The Trooper Difference", title: "A cleaning crew you don't have to manage" })}
          <p class="split-text">The people cleaning your facility are Trooper USA employees: screened, trained, uniformed and supervised by our own leads. You get consistent results without the hiring, scheduling and turnover headaches.</p>
          ${checklist(["Background-checked, uniformed W-2 employees", "On-site supervisors and leads accountable for results", "Photo-documented inspections you can review online", "Smartphone timekeeping with no-show alerts"])}
          <a class="text-link" href="managed-staffing.html">How our staffing model works ${ARROW}</a>` }), "white")}
${ctaBand()}`,
});

page({
  file: "pressure-washing.html", section: "services",
  title: "Pressure Washing | TrooperUSA",
  description: "Commercial pressure washing and parking lot care for entrances, walkways, building exteriors and lots.",
  body: `${pageHero({ eyebrow: "Services", crumb: "Services", title: "Pressure Washing", image: "photo-golden-entrance.jpg",
    lede: "Entrances, walkways, parking areas and building exteriors restored and kept clean, so your property makes the right first impression." })}
${section(`${sectionHead({ eyebrow: "What's Included", title: "The outside of your facility, handled", intro: "The first thing visitors see is your entrance. We keep the exterior to the same standard as the inside." })}
${cards([
  { icon: "building", title: "Entrances &amp; Exteriors", text: "Pressure washing for building entrances, storefronts, exterior walls and hardscape." },
  { icon: "drop", title: "Walkways &amp; Sidewalks", text: "Removal of dirt, stains and buildup from walkways, plazas and high-traffic paths." },
  { icon: "road", title: "Parking Lot Care", text: "Parking lot sweeping that keeps lots and drive areas clear of debris." },
])}`)}
${section(split({ image: "photo-pressure-walk.jpg", alt: "Trooper USA team member pressure washing a walkway at sunset", reverse: true, body: `
          ${sectionHead({ eyebrow: "One Program", title: "Inside and out, under one team" })}
          <p class="split-text">Pressure washing doesn't need a separate vendor. Add it to your Trooper USA cleaning program and it's scheduled, staffed and inspected the same way as everything else.</p>
          ${checklist(["Scheduled around your hours to avoid disrupting tenants and customers", "Performed by uniformed, background-checked Trooper USA employees", "Tracked with the same timekeeping and inspection technology"])}
          <a class="text-link" href="commercial-cleaning.html">See our commercial cleaning services ${ARROW}</a>` }), "white")}
${ctaBand()}`,
});

page({
  file: "managed-staffing.html", section: "services",
  title: "Managed Staffing | TrooperUSA",
  description: "Trooper USA recruits, screens, trains, uniforms and manages your custodial workforce: W-2 employees, 71% turnover vs. a 300% industry average.",
  body: `${pageHero({ eyebrow: "Services", crumb: "Services", title: "Managed Staffing", image: "photo-golden-entrance.jpg",
    lede: "We recruit, screen, train, uniform and manage your custodial workforce, so you get a reliable team without the cost and risk of hiring it yourself." })}
${section(`${sectionHead({ eyebrow: "Why It Matters", title: "Staffing is our core business, not a side service", intro: "Most janitorial problems are people problems: no-shows, turnover and untrained staff. Our model is built to solve them." })}
${stats([
  { value: "71%", label: "Trooper USA employee turnover" },
  { value: "300%", label: "National industry average" },
  { value: "100%", label: "Direct W-2 employees" },
])}`)}
${section(split({ image: "photo-lobby.jpg", alt: "Trooper USA team member operating a floor machine in an office lobby", body: `
          ${sectionHead({ eyebrow: "Every Hire", title: "Screened before they set foot in your building" })}
          ${checklist(SCREENING)}` }), "white")}
${section(`${sectionHead({ eyebrow: "How We Manage", title: "A clear chain of accountability", intro: "Every account has a defined structure, so there's always someone responsible for your results.", light: true })}
${steps([
  { title: "Regional Manager", text: "Oversees operations and quality across the region." },
  { title: "Account Manager", text: "Your point of contact, responsible for your account." },
  { title: "Supervisor", text: "Manages crews and inspections day to day." },
  { title: "Leads", text: "Work alongside the team and keep standards on every shift." },
  { title: "Front-Line Staff", text: "Trained, uniformed Trooper USA employees." },
])}`, "dark")}
${section(`${sectionHead({ eyebrow: "Specialty Staffing", title: "Rental car industry staffing", intro: "Beyond custodial work, we staff the operations that keep rental car locations moving." })}
${cards([
  { icon: "car", title: "Shuttling", text: "Drivers moving vehicles and customers between lots and terminals." },
  { icon: "idcard", title: "Valet &amp; Greeters", text: "Customer-facing staff for arrivals, returns and service counters." },
  { icon: "sparkle", title: "Detailers", text: "Vehicle cleaning and turnaround between rentals." },
  { icon: "shield", title: "Gate Attendants", text: "Staff managing lot entry and exit." },
], 4)}`)}
${ctaBand("Let us build your team.", "Tell us about your facility and staffing needs, and we'll propose a managed team and structure around them.")}`,
});

// ================================================================ INDUSTRIES
const industries = [
  { id: "aviation", icon: "plane", title: "Aviation", text: "Airports run around the clock and never get a quiet night. Our leadership has managed custodial operations at Phoenix Sky Harbor International Airport, where reliability and coverage are non-negotiable." },
  { id: "commercial-properties", icon: "building", title: "Commercial Properties", text: "Office buildings, high-tech workplaces and commercial properties that need to look their best for tenants, employees and visitors every morning." },
  { id: "automotive-fleet", icon: "car", title: "Automotive &amp; Fleet", text: "Specialized staffing for the rental car industry: shuttle drivers, valet and greeters, detailers and gate attendants.", link: ["managed-staffing.html", "Rental car staffing"] },
  { id: "government", icon: "landmark", title: "Government Facilities", text: "Dependable, background-checked teams for public buildings, backed by veteran and minority supplier certifications.", link: ["veteran-owned-values.html", "Our certifications"] },
  { id: "manufacturing", icon: "factory", title: "Manufacturing &amp; High-Tech", text: "Plant floors, production areas and clean rooms. Our leadership's experience includes high-tech and manufacturing leaders such as Freescale, Sumco USA, Hewlett-Packard and Lockheed Martin." },
  { id: "education", icon: "cap", title: "Schools &amp; Universities", text: "Clean, safe classrooms, halls and common areas, scheduled around the academic calendar." },
  { id: "medical", icon: "medical", title: "Medical &amp; Dental", text: "Medical and dental offices where cleanliness and sanitation are part of patient care." },
  { id: "construction", icon: "hardhat", title: "Construction", text: "Cleanup on construction sites and new builds, getting spaces ready for move-in." },
  { id: "restaurants-retail", icon: "store", title: "Restaurants &amp; Retail", text: "Dining rooms, kitchens, storefronts and retail floors kept customer-ready." },
];
page({
  file: "industries.html", section: "industries",
  title: "Industries We Serve | TrooperUSA",
  description: "Janitorial services and managed staffing for aviation, commercial properties, rental car operations, government, manufacturing, education, medical, construction and retail.",
  body: `${pageHero({ eyebrow: "Industries", title: "Industries We Serve", image: "photo-lobby.jpg",
    lede: "From airports and plant floors to offices and storefronts, our teams are built around the demands of your environment." })}
${section(`${sectionHead({ eyebrow: "Where We Work", title: "Experience across every kind of facility", intro: "Each environment has its own schedule, standards and risks. Our leadership has spent decades managing custodial, floor care, clean room and staffing operations across all of them." })}
      <ul class="industry-list">
${industries.map((i) => `        <li class="industry" id="${i.id}">
          ${icon(i.icon)}
          <div>
            <h3>${i.title}</h3>
            <p>${i.text}</p>
            ${i.link ? `<a class="text-link" href="${i.link[0]}">${i.link[1]} ${ARROW}</a>` : ""}
          </div>
        </li>`).join("\n")}
      </ul>`)}
${ctaBand("Don't see your industry?", "If your facility has people, floors and standards to keep, we can staff and clean it. Tell us about it.")}`,
});

// ================================================================ INNOVATION
page({
  file: "technology.html", section: "innovation",
  title: "Technology | TrooperUSA",
  description: "Smartphone timekeeping, real-time alerts, photo-documented inspections and online reporting: the technology behind Trooper USA's service.",
  body: `${pageHero({ eyebrow: "Innovation", crumb: "Innovation", title: "Technology", image: "photo-pressure-walk.jpg",
    lede: "We invest in technology that lowers operating costs and gives you real-time visibility into the work happening in your facility." })}
${section(`${sectionHead({ eyebrow: "What You Get", title: "Visibility most janitorial companies can't offer", intro: "You shouldn't have to wonder whether your crew showed up or the job got done. Our systems show you." })}
${cards(TECH)}`)}
${section(`${sectionHead({ eyebrow: "The Result", title: "Fewer surprises, lower costs", light: true })}
${checklist(["Coverage gaps are caught as they happen, not the next morning", "Quality is documented with photos, not promised", "Reporting is ready for your own audits and reviews", "Automation keeps administrative overhead, and your cost, down"], true)}
      <a class="text-link text-link--light" href="service-quality.html">How we use it to check quality ${ARROW}</a>`, "dark")}
${ctaBand()}`,
});

page({
  file: "operational-systems.html", section: "innovation",
  title: "Operational Systems | TrooperUSA",
  description: "The management structure, recruiting and equipment standards that keep Trooper USA operations consistent.",
  body: `${pageHero({ eyebrow: "Innovation", crumb: "Innovation", title: "Operational Systems", image: "photo-lobby.jpg",
    lede: "Consistent results come from consistent systems: a defined management structure, year-round recruiting and carefully chosen equipment." })}
${section(`${sectionHead({ eyebrow: "Management Structure", title: "Every account has an owner", intro: "Responsibility is defined from the region down to the shift, so issues are resolved quickly and nothing falls between the cracks." })}
${steps([
  { title: "Regional Manager", text: "Regional operations, quality and growth." },
  { title: "Account Manager", text: "Your dedicated point of contact." },
  { title: "Supervisor", text: "Daily crew management and inspections." },
  { title: "Leads", text: "Standards on every shift." },
  { title: "Front-Line Staff", text: "Trained, uniformed employees." },
])}`)}
${section(split({ image: "photo-lobby.jpg", alt: "Trooper USA team member with floor equipment in a lobby", reverse: true, body: `
          ${sectionHead({ eyebrow: "Always Staffed", title: "Recruiting never stops" })}
          <p class="split-text">Our recruiters work year-round, so qualified, screened candidates are ready when you need coverage. It's how we keep turnover at 71% against a 300% industry average.</p>
          <a class="text-link" href="managed-staffing.html">Our staffing model ${ARROW}</a>` }), "white")}
${section(`${sectionHead({ eyebrow: "Strategic Equipment Partners", title: "Equipment chosen to work harder", intro: "We partner with equipment providers that meet our standards:" })}
${cards([
  { icon: "chart", title: "Cost &amp; Productivity", text: "Innovative products with measurable cost and productivity gains." },
  { icon: "cog", title: "Multi-Tasking, Easy Upkeep", text: "Equipment that does more and is simple to maintain." },
  { icon: "leaf", title: "Eco-Friendly Cleaning", text: "Chemical-free and environmentally friendly cleaning technology." },
  { icon: "volume", title: "Low Emission, Low Noise", text: "Quieter, cleaner equipment for occupied buildings." },
  { icon: "box", title: "Reliable Availability", text: "Dependable product supply, so work never waits on parts." },
])}`)}
${ctaBand()}`,
});

page({
  file: "service-quality.html", section: "innovation",
  title: "Service Quality | TrooperUSA",
  description: "How Trooper USA documents, inspects and reports on the quality of its janitorial work.",
  body: `${pageHero({ eyebrow: "Innovation", crumb: "Innovation", title: "Service Quality", image: "photo-golden-entrance.jpg",
    lede: "Quality isn't a promise we make. It's something we inspect, document and report, so you can see it for yourself." })}
${section(`${sectionHead({ eyebrow: "How We Check It", title: "Four layers of quality control" })}
${cards([
  { icon: "camera", title: "Documented Inspections", text: "Supervisors inspect work and document it with photos you can review online in real time." },
  { icon: "users", title: "Hands-On Supervision", text: "Leads work every shift and supervisors manage crews daily, so standards are enforced on site." },
  { icon: "book", title: "Structured Training", text: "A five-phase training program, from the basics to customer-specific procedures.", href: "staff-training.html", more: "See the program" },
  { icon: "chart", title: "Reporting You Can Use", text: "Performance reports online, exportable to Excel or PDF for your own reviews." },
], 4)}`)}
${section(`${sectionHead({ eyebrow: "Retention Is Quality", title: "The same people, getting better at your building", intro: "Every time a cleaner leaves, knowledge of your facility leaves with them. Keeping our people is how we keep your standards.", light: true })}
${stats([
  { value: "71%", label: "Trooper USA employee turnover" },
  { value: "300%", label: "National industry average" },
])}`, "dark")}
${ctaBand()}`,
});

// ================================================================ ABOUT
page({
  file: "our-story.html", section: "about",
  title: "Our Story | TrooperUSA",
  description: "Trooper USA is a minority and disabled veteran-owned commercial janitorial and managed staffing company led by CEO Jesse Villarreal.",
  body: `${pageHero({ eyebrow: "About", crumb: "About", title: "Our Story", image: "photo-golden-entrance.jpg",
    lede: "A minority and disabled veteran-owned company that takes on the behind-the-scenes work, so our clients can focus on their own priorities." })}
${section(split({ image: "photo-uniform.jpg", alt: "Trooper USA uniform", body: `
          ${sectionHead({ eyebrow: "Who We Are", title: "Janitorial service, managed like a mission" })}
          <p class="split-text">Trooper USA is a commercial janitorial company built around managed staffing. We take on the risk and cost of recruiting, hiring, training and keeping a custodial workforce, and we invest in technology that brings operating costs down.</p>
          <p class="split-text">Our management team brings decades of experience serving office, high-tech and manufacturing environments, and we're proud to hire veterans.</p>` }), "white")}
  <section class="mission mission--plain" aria-labelledby="story-mission">
    <div class="wrap">
      <p class="eyebrow" id="story-mission">Our Mission</p>
      <blockquote class="mission-statement">
        <p>To provide high-quality, dependable janitorial services to our customers while maintaining a work environment that attracts and retains the most skilled employees while ensuring that all associates are treated with respect and dignity.</p>
      </blockquote>
    </div>
  </section>
${section(`${sectionHead({ eyebrow: "Leadership", title: "Jesse Villarreal, CEO", light: true })}
      <div class="leader">
        <div class="leader-body">
          <p>Jesse Villarreal has more than 24 years of experience managing custodial, floor care, clean room and staffing operations. He served in the U.S. Army from 1966 to 1968.</p>
          <p>He holds an MBA from Our Lady of the Lake University, two BBAs from the University of Houston&ndash;Downtown, and an AA from San Jacinto Junior College.</p>
        </div>
        <div class="leader-clients">
          <h3>Jesse's career includes service for</h3>
          <ul>
            <li>Phoenix Sky Harbor International Airport</li>
            <li>Lockheed Martin</li>
            <li>Hewlett-Packard</li>
            <li>Freescale</li>
            <li>Sumco USA</li>
            <li>ConocoPhillips</li>
            <li>Exxon</li>
            <li>Phoenix Convention Center</li>
            <li>APS Nuclear Power Plant</li>
          </ul>
        </div>
      </div>`, "dark")}
${section(`${sectionHead({ eyebrow: "Where We Are", title: "Offices across the Southwest", intro: "Headquartered in the Phoenix area, with branch and regional presence across six more states." })}
      <ul class="offices">
${OFFICES.map(([st, cities]) => `        <li class="office">${icon("pin")}<div><h3>${st}</h3><p>${cities}</p></div></li>`).join("\n")}
      </ul>`)}
${ctaBand()}`,
});

page({
  file: "veteran-owned-values.html", section: "about",
  title: "Veteran-Owned Values | TrooperUSA",
  description: "Trooper USA is a minority and disabled veteran-owned company. Discipline, accountability and reliability define how we work, and we hire vets.",
  body: `${pageHero({ eyebrow: "About", crumb: "About", title: "Veteran-Owned Values", image: "photo-pressure-walk.jpg",
    lede: "Minority and disabled veteran-owned, led by a U.S. Army veteran, and proud to hire vets. Military values shape how we run every account." })}
${section(`${sectionHead({ eyebrow: "How We Work", title: "Values you can see on every shift" })}
${cards([
  { icon: "target", title: "Discipline", text: "Defined standards, followed every shift, not just when someone is watching." },
  { icon: "shield", title: "Accountability", text: "A clear chain of responsibility, from the regional manager to the front line." },
  { icon: "check", title: "Reliability", text: "Coverage you can count on, backed by timekeeping and no-show alerts." },
  { icon: "compass", title: "Mission-Focused", text: "Your facility's needs set the plan. We execute it." },
  { icon: "medal", title: "Veteran Leadership", text: "Led by CEO Jesse Villarreal, a U.S. Army veteran." },
  { icon: "users", title: "We Hire Vets", text: "Veterans bring the skills and work ethic our clients rely on.", href: "careers.html", more: "Careers" },
])}`)}
${section(`${sectionHead({ eyebrow: "Certifications", title: "Recognized and certified", intro: "Trooper USA holds veteran and minority business certifications that support government and supplier-diversity programs.", light: true })}
      <ul class="cert-list">
${CERTS.map((c) => `        <li>${icon("star", "check-icon")}<span>${c}</span></li>`).join("\n")}
      </ul>`, "dark")}
${ctaBand()}`,
});

page({
  file: "staff-training.html", section: "about",
  title: "Staff Training | TrooperUSA",
  description: "Trooper USA's five-phase staff training program, plus management, project staff and safety tracks.",
  body: `${pageHero({ eyebrow: "About", crumb: "About", title: "Staff Training", image: "photo-pressure-walk.jpg",
    lede: "Every Trooper USA employee moves through our structured, five-phase training program before and during their work in your facility." })}
${section(`${sectionHead({ eyebrow: "The Program", title: "Five phases, from the basics to your building" })}
${steps([
  { title: "Phase I: Basics", text: "Core cleaning methods, equipment, chemicals and our standards." },
  { title: "Phase II: On-the-Job", text: "Hands-on training alongside experienced leads." },
  { title: "Phase III: Customer-Specific", text: "Your facility's procedures, priorities and requirements." },
  { title: "Phases IV &amp; V: Project Work", text: "Specialized project skills such as floor care programs." },
])}`)}
${section(`${sectionHead({ eyebrow: "Specialized Tracks", title: "Training beyond the front line" })}
${cards([
  { icon: "briefcase", title: "Management Training", text: "Preparing supervisors and managers to lead crews and accounts." },
  { icon: "layers", title: "Project Staff Training", text: "Skills for specialized work such as floor care projects." },
  { icon: "shield", title: "Safety Training", text: "Safe practices for people, equipment and chemicals." },
])}`, "white")}
${ctaBand()}`,
});

page({
  file: "careers.html", section: "about",
  title: "Careers | TrooperUSA",
  description: "Join Trooper USA: W-2 employment, bi-weekly pay, structured training and a company that hires vets.",
  body: `${pageHero({ eyebrow: "About", crumb: "About", title: "Careers", image: "photo-pressure-walk.jpg",
    lede: "Join a team that treats every associate with respect and dignity. We're recruiting year-round, and we hire vets." })}
${section(`${sectionHead({ eyebrow: "Why Trooper USA", title: "A job built to keep you" })}
${cards([
  { icon: "idcard", title: "Real Employment", text: "You're a direct W-2 employee of Trooper USA, not a contractor." },
  { icon: "wallet", title: "Bi-Weekly Pay", text: "Paid every two weeks by direct deposit or paycard." },
  { icon: "book", title: "Training That Grows You", text: "A five-phase program plus management and project tracks.", href: "staff-training.html", more: "See the program" },
  { icon: "medal", title: "We Hire Vets", text: "Veteran-owned and veteran-led, and proud to hire those who served." },
], 4)}`)}
${section(`${sectionHead({ eyebrow: "Open Roles", title: "Where you could start" })}
      <div class="roles">
        <div class="role-group">
          <h3>Custodial &amp; Facility</h3>
          <ul><li>Custodians</li><li>Floor care technicians</li><li>Porters</li><li>Leads &amp; supervisors</li></ul>
        </div>
        <div class="role-group">
          <h3>Rental Car Operations</h3>
          <ul><li>Shuttle drivers</li><li>Valet &amp; greeters</li><li>Detailers</li><li>Gate attendants</li></ul>
        </div>
      </div>`, "white")}
${section(`${sectionHead({ eyebrow: "Requirements", title: "What we ask of every applicant", light: true })}
${checklist(SCREENING, true)}`, "dark")}
${ctaBand("Ready to apply?", "Call our office and our recruiters will walk you through the next steps.",
  `<a class="btn btn-primary" href="tel:+14802468016">Call a Recruiter ${ARROW}</a>`)}`,
});

// ================================================================ QUOTE
page({
  file: "get-a-quote.html", section: null, scripts: ["js/quote.js"],
  title: "Get a Quote | TrooperUSA",
  description: "Request a quote for commercial cleaning, pressure washing or managed staffing from Trooper USA.",
  body: `${pageHero({ eyebrow: "Get a Quote", title: "Get a Quote", image: "photo-lobby.jpg",
    lede: "Tell us about your facility and what you need. We'll follow up to build a cleaning and staffing plan around it." })}
${section(`
      <div class="quote-layout">
        <form class="quote-form" id="quote-form" name="quote" method="POST" action="/get-a-quote.html" data-netlify="true" netlify-honeypot="bot-field" novalidate>
          <input type="hidden" name="form-name" value="quote">
          <p class="visually-hidden" aria-hidden="true"><label>Leave this empty <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
          <h2>Request a quote</h2>
          <div class="form-grid">
            <label class="field"><span>Name <em>*</em></span><input name="name" autocomplete="name" required></label>
            <label class="field"><span>Company <em>*</em></span><input name="company" autocomplete="organization" required></label>
            <label class="field"><span>Email <em>*</em></span><input name="email" type="email" autocomplete="email" required></label>
            <label class="field"><span>Phone</span><input name="phone" type="tel" autocomplete="tel"></label>
            <label class="field"><span>Facility type</span>
              <select name="facility">
                <option value="">Select one</option>
${industries.map((i) => `                <option>${i.title}</option>`).join("\n")}
                <option>Other</option>
              </select>
            </label>
            <label class="field"><span>City &amp; state</span><input name="location" autocomplete="address-level2"></label>
          </div>
          <fieldset class="field-set">
            <legend>Services you're interested in</legend>
            <label class="check"><input type="checkbox" name="services" value="Commercial Cleaning"> Commercial Cleaning</label>
            <label class="check"><input type="checkbox" name="services" value="Pressure Washing"> Pressure Washing</label>
            <label class="check"><input type="checkbox" name="services" value="Managed Staffing"> Managed Staffing</label>
          </fieldset>
          <label class="field"><span>Tell us about your facility</span><textarea name="message" rows="5" placeholder="Size, schedule, current challenges..."></textarea></label>
          <p class="form-error" id="quote-error" hidden>Please fill in your name, company and a valid email.</p>
          <button class="btn btn-primary" type="submit">Send Request ${ARROW}</button>
          <div class="form-success" id="quote-success" hidden>
            <h3>Thank you. Your request is in.</h3>
            <p>A member of our team will follow up shortly.</p>
          </div>
        </form>

        <aside class="contact-card">
          <h2>Prefer to talk?</h2>
          <ul class="contact-list">
            <li>${icon("phone")}<div><span>Office</span><a href="tel:+14802468016">(480) 246-8016</a></div></li>
            <li>${icon("pin")}<div><span>Headquarters</span>3707 E. Southern Ave., Suite 2003<br>Mesa, AZ 85206</div></li>
          </ul>
          <h3>Offices</h3>
          <ul class="contact-offices">
${OFFICES.map(([st, cities]) => `            <li><strong>${st}</strong> ${cities}</li>`).join("\n")}
          </ul>
        </aside>
      </div>`)}`,
});
