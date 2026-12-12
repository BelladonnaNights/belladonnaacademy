// Belladonna Academy — shared header + icons (used by dashboard.html and modules.html)

const esc = s => String(s ?? "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");

const svg = (inner, size = 22, sw = 2) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;

export const ICONS = {
  check:   svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 20, 2.6),
  chevron: svg('<path d="M9 5l7 7-7 7"/>', 18, 2.4),
  lock:    svg('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', 26),
  lockSm:  svg('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', 16),
  user:    svg('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>', 22),
  play:    '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>',
};

// active: "dashboard" | "training" | "courses" | "admin"
export function renderAcademyNav(profile = {}, active = "dashboard", course = "academy") {
  const c = encodeURIComponent(course);
  const link = (key, label, href) => `<a class="ac-nav-link ${active === key ? "active" : ""}" href="${href}">${label}</a>`;
  const avatar = profile.photoUrl ? `<img src="${esc(profile.photoUrl)}" alt=""/>` : ICONS.user;
  return `
  <header class="ac-nav">
    <a class="ac-brand" href="courses.html">
      <span class="ac-brand-stack"><span class="ac-brand-name">Belladonna</span><span class="ac-brand-sub">Academy</span></span>
      <span class="ac-brand-sep"></span>
      <span class="ac-brand-gold">Host Training</span>
    </a>
    <nav class="ac-nav-links">
      ${link("dashboard", "Dashboard", `dashboard.html?course=${c}`)}
      ${link("training", "Training", `modules.html?course=${c}`)}
      ${link("courses", "Courses", "courses.html")}
      ${profile.role === "admin" ? link("admin", "Admin", "admin.html") : ""}
      <a class="ac-avatar" href="profile.html" title="My profile">${avatar}</a>
      <button class="ac-nav-out" onclick="window._logout && window._logout()">Sign out</button>
    </nav>
  </header>`;
}
