const TOOLS = [
  {
    id: 1,
    category: "trending",
    title: "Midjourney",
    desc: "Leading AI image generator via Discord. Create stunning visuals from text prompts.",
    tags: ["AI", "Image", "Discord"],
    url: "https://midjourney.com",
  },
  {
    id: 2,
    category: "ai-photo",
    title: "Leonardo.ai",
    desc: "Free AI art and image generator with canvas editor and model training.",
    tags: ["AI", "Photo", "Free Tier"],
    url: "https://leonardo.ai",
  },
  {
    id: 3,
    category: "ai-photo",
    title: "Bing Image Creator",
    desc: "Microsoft's DALL-E 3 powered image generator, free with a Microsoft account.",
    tags: ["DALL-E 3", "Microsoft", "Free"],
    url: "https://www.bing.com/images/create",
  },
  {
    id: 4,
    category: "editing",
    title: "Photopea",
    desc: "Free online Photoshop alternative. Edit PSD, AI, Sketch, XD, and more in the browser.",
    tags: ["Photo", "Editor", "PSD"],
    url: "https://www.photopea.com",
  },
  {
    id: 5,
    category: "editing",
    title: "Remove.bg",
    desc: "Remove image backgrounds automatically in seconds, free for standard resolution.",
    tags: ["Background", "Editor"],
    url: "https://www.remove.bg",
  },
  {
    id: 6,
    category: "dev",
    title: "GitHub Copilot",
    desc: "AI pair programmer that helps you write code faster inside your editor.",
    tags: ["AI", "Coding", "Extension"],
    url: "https://github.com/features/copilot",
  },
  {
    id: 7,
    category: "dev",
    title: "VS Code",
    desc: "Free, open-source code editor from Microsoft with a massive extension ecosystem.",
    tags: ["Editor", "IDE", "Free"],
    url: "https://code.visualstudio.com",
  },
  {
    id: 8,
    category: "dev",
    title: "Stack Overflow",
    desc: "The largest developer community for Q&A on programming and tech issues.",
    tags: ["Q&A", "Community", "Dev"],
    url: "https://stackoverflow.com",
  },
  {
    id: 9,
    category: "terminal",
    title: "curl",
    desc: "Transfer data to/from a server. Great for testing APIs and downloading files.",
    tags: ["Command", "Network", "Built-in"],
    url: "https://curl.se",
  },
  {
    id: 10,
    category: "terminal",
    title: "ffmpeg",
    desc: "The Swiss Army knife for audio and video processing from the command line.",
    tags: ["Video", "Audio", "CLI"],
    url: "https://ffmpeg.org",
  },
  {
    id: 11,
    category: "terminal",
    title: "htop",
    desc: "Interactive process viewer and system monitor for Linux terminals.",
    tags: ["Monitor", "Linux", "CLI"],
    url: "https://htop.dev",
  },
  {
    id: 12,
    category: "trending",
    title: "Stable Diffusion",
    desc: "Open-source text-to-image model you can run locally or in the cloud.",
    tags: ["AI", "Open Source", "Local"],
    url: "https://stability.ai",
  },
  {
    id: 13,
    category: "ai-photo",
    title: "Craiyon",
    desc: "Formerly DALL-E Mini — a simple, free AI image generator in your browser.",
    tags: ["AI", "Free", "Browser"],
    url: "https://www.craiyon.com",
  },
  {
    id: 14,
    category: "editing",
    title: "Canva",
    desc: "Easy online design tool for social media, presentations, and photo editing.",
    tags: ["Design", "Templates", "Free Tier"],
    url: "https://www.canva.com",
  },
  {
    id: 15,
    category: "dev",
    title: "MDN Web Docs",
    desc: "The definitive resource for web development standards and references.",
    tags: ["Reference", "Web", "Free"],
    url: "https://developer.mozilla.org",
  },
  {
    id: 16,
    category: "terminal",
    title: "tmux",
    desc: "Terminal multiplexer — run multiple sessions in one window and detach/reattach.",
    tags: ["Multiplexer", "CLI", "Productivity"],
    url: "https://github.com/tmux/tmux",
  },
];

const grid = document.getElementById("grid");
const search = document.getElementById("search");
const chips = document.querySelectorAll(".chip");
const themeToggle = document.getElementById("theme-toggle");

let currentCategory = "all";
let currentQuery = "";

function render() {
  grid.innerHTML = "";

  const filtered = TOOLS.filter((t) => {
    const matchCat = currentCategory === "all" || t.category === currentCategory;
    const matchQuery =
      !currentQuery ||
      t.title.toLowerCase().includes(currentQuery) ||
      t.desc.toLowerCase().includes(currentQuery) ||
      t.tags.some((tag) => tag.toLowerCase().includes(currentQuery));
    return matchCat && matchQuery;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty">
        <h3>No tools found</h3>
        <p>Try a different category or search term.</p>
      </div>
    `;
    return;
  }

  filtered.forEach((tool) => {
    const card = document.createElement("article");
    card.className = "card";
    card.dataset.category = tool.category;

    card.innerHTML = `
      <span class="cat">${formatCategory(tool.category)}</span>
      <h3>${escapeHtml(tool.title)}</h3>
      <p>${escapeHtml(tool.desc)}</p>
      <div class="tags">
        ${tool.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}
      </div>
      <a class="btn" href="${escapeHtml(tool.url)}" target="_blank" rel="noopener">Open Tool</a>
    `;

    grid.appendChild(card);
  });
}

function formatCategory(cat) {
  const map = {
    all: "All",
    trending: "Trending",
    "ai-photo": "AI Photo",
    editing: "Editing",
    dev: "Developer",
    terminal: "Terminal",
  };
  return map[cat] || cat;
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    currentCategory = chip.dataset.category;
    render();
  });
});

search.addEventListener("input", (e) => {
  currentQuery = e.target.value.toLowerCase().trim();
  render();
});

// Theme toggle (persisted)
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") document.documentElement.classList.add("dark");

themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.classList.toggle("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  themeToggle.querySelector(".icon").textContent = isDark ? "☀️" : "🌙";
});

document.getElementById("year").textContent = new Date().getFullYear();

// Initial render
render();
