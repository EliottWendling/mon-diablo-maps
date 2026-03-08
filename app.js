const versionsSection = document.getElementById("versions-section");
const mapsSection = document.getElementById("maps-section");
const versionsGrid = document.getElementById("versions-grid");
const mapsGrid = document.getElementById("maps-grid");
const mapsTitle = document.getElementById("maps-title");
const backBtn = document.getElementById("back-btn");
const versionNav = document.getElementById("version-nav");

// Build version filter buttons
DIABLO_VERSIONS.forEach((version) => {
  const btn = document.createElement("button");
  btn.className = "version-btn";
  btn.dataset.version = version.id;
  btn.textContent = version.title;
  versionNav.appendChild(btn);
});

// Render all version cards
function renderVersions(filter) {
  versionsGrid.innerHTML = "";
  const list = filter === "all"
    ? DIABLO_VERSIONS
    : DIABLO_VERSIONS.filter((v) => v.id === filter);

  list.forEach((version) => {
    const card = document.createElement("div");
    card.className = "version-card";
    card.innerHTML = `
      <div class="card-header">
        <span class="card-icon">${version.icon}</span>
        <div>
          <div class="card-title">${version.title}</div>
          <div class="card-year">${version.year} &mdash; ${version.developer}</div>
        </div>
      </div>
      <div class="card-body">
        <p class="card-desc">${version.description}</p>
        <div class="card-meta">
          <span class="badge">${version.acts} acte${version.acts > 1 ? "s" : ""}</span>
          ${version.platforms.map((p) => `<span class="badge platform">${p}</span>`).join("")}
        </div>
      </div>
    `;
    card.addEventListener("click", () => showMaps(version));
    versionsGrid.appendChild(card);
  });
}

// Show maps for a specific version
function showMaps(version) {
  mapsTitle.textContent = `${version.icon} ${version.title} — Zones & Cartes`;
  mapsGrid.innerHTML = "";

  version.maps.forEach((map) => {
    const card = document.createElement("div");
    card.className = "map-card";
    card.innerHTML = `
      <h3>${map.name}</h3>
      <div class="map-type">${map.type}</div>
      <p>${map.description}</p>
    `;
    mapsGrid.appendChild(card);
  });

  versionsSection.classList.add("hidden");
  mapsSection.classList.remove("hidden");
}

// Back to versions
backBtn.addEventListener("click", () => {
  mapsSection.classList.add("hidden");
  versionsSection.classList.remove("hidden");
});

// Filter buttons
versionNav.addEventListener("click", (e) => {
  const btn = e.target.closest(".version-btn");
  if (!btn) return;
  document.querySelectorAll(".version-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  // Go back to versions section if we were on a map
  mapsSection.classList.add("hidden");
  versionsSection.classList.remove("hidden");
  renderVersions(btn.dataset.version);
});

// Initial render
renderVersions("all");
