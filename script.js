// Project cards shown on the home page.
// Each item links to its own standalone HTML page inside case-studies/.
const PROJECTS = [
  {
    slug: "paywave",
    url: "case-studies/paywave.html",
    title: "Paywave",
    summary: "A mobile app for a fintech startup that allows users to send and receive money, pay bills, and manage their finances.",
    coverImage: "images/casestudy-headline-0.png",
    bg: "#E6EEFF",
    fg: "#1D4ED8",
    art: 0
  },
  {
    slug: "attendance-system",
    url: "case-studies/attendance-system.html",
    title: "Geolocation Attendance System",
    summary: "Attendance for a construction company that confirms where staff are and who is checking in.",
    coverImage: "images/casestudy-headline-1.png",
    bg: "#FFF1C2",
    fg: "#1F6F43",
    art: 1
  },
  {
    slug: "Railroad-website-redesign",
    url: "case-studies/railroad-booking.html",
    title: "Railroad Website Redesign",
    summary: "A redesigned booking website for intercity travel: seats, charters, airport pickups and parcel delivery, on desktop and mobile.",
    coverImage: "images/casestudy-headline-2.jpg",
    bg: "#E6EEFF",
    fg: "#1D4ED8",
    art: 2
  },
  {
    slug: "safe-africa-design-project",
    url: "case-studies/safe-africa.html",
    title: "Safe Africa Design Project",
    summary: "Website and communications design for a Safe Africa",
    coverImage: "images/casestudy-headline-3.png",
    bg: "#FFF1C2",
    fg: "#1F6F43",
    art: 3
  }
];

// Build unique category list for filter chips
const categories = [];
PROJECTS.forEach((project) => {
  if (!categories.includes(project.category)) {
    categories.push(project.category);
  }
});

// Fallback geometric SVG artwork when a cover image is missing or omitted
function buildFallbackArt(project) {
  let shapes = `<rect width="400" height="250" fill="${project.bg}"/>`;

  if (project.art === 0) {
    shapes += `<circle cx="270" cy="125" r="85" fill="${project.fg}"/>`;
    shapes += `<rect x="60" y="45" width="110" height="160" fill="none" stroke="${project.fg}" stroke-width="6"/>`;
  } else if (project.art === 1) {
    shapes += `<rect x="90" y="25" width="140" height="200" rx="70" fill="${project.fg}"/>`;
    shapes += `<circle cx="290" cy="75" r="34" fill="${project.fg}" opacity=".5"/>`;
  } else if (project.art === 2) {
    shapes += `<rect x="50" y="150" width="60" height="85" fill="${project.fg}"/>`;
    shapes += `<rect x="130" y="105" width="60" height="130" fill="${project.fg}"/>`;
    shapes += `<rect x="210" y="60" width="60" height="175" fill="${project.fg}"/>`;
    shapes += `<rect x="290" y="20" width="60" height="215" fill="${project.fg}"/>`;
  } else if (project.art === 3) {
    shapes += `<text x="40" y="200" font-size="200" font-weight="700" font-family="Instrument Sans, sans-serif" fill="${project.fg}">Aa</text>`;
  }

  return `<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${shapes}</svg>`;
}

function escapeHtml(value) {
  const div = document.createElement("div");
  div.textContent = value;
  return div.innerHTML;
}

function renderCover(project) {
  if (project.coverImage) {
    return `<img src="${escapeHtml(project.coverImage)}" alt="" data-slug="${escapeHtml(project.slug)}">`;
  }
  return buildFallbackArt(project);
}

function renderTags(project) {
  if (!project.chips || project.chips.length === 0) {
    return "";
  }
  const items = project.chips
    .map((chip) => `<li>${escapeHtml(chip)}</li>`)
    .join("");
  return `<ul class="tags">${items}</ul>`;
}

// Animate hero headline words
function initHeroAnimation() {
  const hey = document.getElementById("hey");
  if (!hey) return;

  const text = hey.textContent;
  hey.setAttribute("aria-label", text);
  hey.innerHTML = "";

  text.split(" ").forEach((word, index) => {
    const wrapper = document.createElement("span");
    wrapper.className = "w";
    wrapper.setAttribute("aria-hidden", "true");

    const inner = document.createElement("span");
    inner.style.setProperty("--i", index);
    inner.textContent = word;

    wrapper.appendChild(inner);
    hey.appendChild(wrapper);
    hey.appendChild(document.createTextNode(" "));
  });
}

// Render project cards in the grid
const grid = document.getElementById("grid");
const filters = document.getElementById("filters");
let activeCategory = "All";

function renderGrid() {
  if (!grid) return;
  grid.innerHTML = "";

  PROJECTS.forEach((project) => {
    if (activeCategory !== "All" && project.category !== activeCategory) {
      return;
    }

    const card = document.createElement("a");
    card.className = "card";
    card.href = project.url;
    card.innerHTML = `
      <div class="cover">${renderCover(project)}</div>
      <div class="cbody">
        <h3>${escapeHtml(project.title)}</h3>
        <p>${escapeHtml(project.summary)}</p>
        ${renderTags(project)}
      </div>
    `;

    // Fall back to geometric SVG art if local image file is missing
    const img = card.querySelector("img");
    if (img) {
      img.addEventListener("error", () => {
        img.parentNode.innerHTML = buildFallbackArt(project);
      });
    }

    grid.appendChild(card);
  });
}

// Render category filter buttons
function initFilters() {
  if (!filters) return;

  categories.forEach((category, index) => {
    const button = document.createElement("button");
    button.className = "chip";
    button.type = "button";
    button.textContent = category;
    button.setAttribute("aria-pressed", index === 0 ? "true" : "false");

    button.addEventListener("click", () => {
      filters.querySelectorAll(".chip").forEach((chip) => {
        chip.setAttribute("aria-pressed", "false");
      });
      button.setAttribute("aria-pressed", "true");
      activeCategory = category;
      renderGrid();
    });

    filters.appendChild(button);
  });

  if (categories.length < 3) {
    filters.classList.add("hidden");
  }
}

initHeroAnimation();
initFilters();
renderGrid();