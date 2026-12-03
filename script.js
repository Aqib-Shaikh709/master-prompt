const CATEGORIES = [
  {
    id: "ai-image",
    title: "AI Image Prompts",
    desc: "Copy-paste prompts for Midjourney, Stable Diffusion, DALL-E, Leonardo, or any AI image generator.",
    itemCount: 0,
  },
  {
    id: "ai-text",
    title: "AI Text Prompts",
    desc: "Prompts for ChatGPT, Claude, Llama, or any LLM — writing, coding, summarizing, roleplay.",
    itemCount: 0,
  },
  {
    id: "terminal",
    title: "Terminal Commands",
    desc: "Raw shell commands for curl, ffmpeg, tar, chmod, and general terminal use.",
    itemCount: 0,
  },
  {
    id: "git",
    title: "Git Commands",
    desc: "Essential git workflows — init, clone, commit, push, pull, branches, history.",
    itemCount: 0,
  },
  {
    id: "dev",
    title: "Dev & Server",
    desc: "npm, python, docker, and general development one-liners.",
    itemCount: 0,
  },
];

const ITEMS = {
  "ai-image": [
    {
      title: "Photorealistic Portrait",
      code: "photorealistic portrait of a person, 85mm lens, f/1.8, soft natural lighting, shallow depth of field, highly detailed skin texture, cinematic color grading, 8k, masterpiece --ar 4:5 --style raw",
      desc: "Lifelike human portrait with camera-lens realism.",
      platform: "Any AI image generator",
    },
    {
      title: "Cyberpunk Cityscape",
      code: "cyberpunk cityscape at night, neon signs, rain-slicked streets, volumetric fog, wide angle, cinematic lighting, trending on artstation, hyper-detailed, futuristic --ar 16:9",
      desc: "Neon-lit dystopian urban scene.",
      platform: "Any AI image generator",
    },
    {
      title: "Minimalist Logo",
      code: "minimalist logo design, flat vector, single color, white background, modern typography, scalable, professional branding, simple geometric shapes",
      desc: "Clean logo mark suitable for vector export.",
      platform: "Any AI image generator",
    },
    {
      title: "Studio Ghibli Landscape",
      code: "studio ghibli style landscape, lush green hills, hand-painted, soft pastel colors, whimsical atmosphere, cozy, detailed background, anime film still",
      desc: "Soft, hand-drawn anime environment.",
      platform: "Any AI image generator",
    },
    {
      title: "Cybernetic Samurai",
      code: "cybernetic samurai warrior, neon armor, katana, futuristic tokyo background, cinematic, highly detailed, digital art, sharp focus, 8k --ar 3:4",
      desc: "Sci-fi character with traditional Japanese influence.",
      platform: "Any AI image generator",
    },
  ],
  "ai-text": [
    {
      title: "Explain Like I'm 5",
      code: "Explain [TOPIC] like I'm 5 years old. Use simple analogies, avoid jargon, and keep it under 200 words.",
      desc: "Break down any complex topic into simple terms.",
      platform: "Any LLM",
    },
    {
      title: "Professional Email",
      code: "Write a professional email to [RECIPIENT] regarding [SUBJECT]. Keep it under 150 words, polite but direct, with a clear call to action.",
      desc: "Draft workplace emails quickly.",
      platform: "Any LLM",
    },
    {
      title: "Code Review",
      code: "Review the following code for bugs, security issues, and performance problems. Suggest specific optimizations with before/after examples:\n\n[PASTE CODE HERE]",
      desc: "Get a code audit from an AI.",
      platform: "Any LLM",
    },
    {
      title: "Article Summary",
      code: "Summarize the following article into 5 bullet points. Focus on the key takeaways and actionable insights:\n\n[PASTE ARTICLE TEXT]",
      desc: "Condense long-form content fast.",
      platform: "Any LLM",
    },
    {
      title: "Interview Practice",
      code: "Act as a senior [ROLE] interviewer. Ask me one interview question at a time, wait for my answer, then give feedback before moving to the next question. Start with the first question.",
      desc: "Practice job interviews with an AI.",
      platform: "Any LLM",
    },
  ],
  terminal: [
    {
      title: "Check HTTP Headers",
      code: "curl -I https://example.com",
      desc: "View HTTP response headers without downloading the body.",
      platform: "Terminal",
    },
    {
      title: "POST JSON to API",
      code: "curl -X POST -H \"Content-Type: application/json\" -d '{\"key\":\"value\"}' https://api.example.com/endpoint",
      desc: "Send JSON data to any API endpoint.",
      platform: "Terminal",
    },
    {
      title: "Download a File",
      code: "curl -O https://example.com/file.zip",
      desc: "Download a file from any URL.",
      platform: "Terminal",
    },
    {
      title: "Resize Video to 720p",
      code: "ffmpeg -i input.mp4 -vf \"scale=1280:720\" output.mp4",
      desc: "Scale any video to 720p resolution.",
      platform: "ffmpeg",
    },
    {
      title: "Extract Audio from Video",
      code: "ffmpeg -i input.mp4 -vn output.mp3",
      desc: "Pull the audio track out of a video file.",
      platform: "ffmpeg",
    },
    {
      title: "Compress a Folder",
      code: "tar -czvf archive.tar.gz /path/to/folder",
      desc: "Compress a directory into a .tar.gz archive.",
      platform: "Terminal",
    },
    {
      title: "Make Script Executable",
      code: "chmod +x script.sh",
      desc: "Give execute permissions to a shell script.",
      platform: "Terminal",
    },
  ],
  git: [
    {
      title: "Initialize Repository",
      code: "git init",
      desc: "Start a new git repository in the current folder.",
      platform: "Git",
    },
    {
      title: "Clone Repository",
      code: "git clone https://github.com/user/repo.git",
      desc: "Download a copy of any remote repository.",
      platform: "Git",
    },
    {
      title: "Stage and Commit",
      code: "git add . && git commit -m \"descriptive commit message\"",
      desc: "Stage all changes and commit in one line.",
      platform: "Git",
    },
    {
      title: "Push to Remote",
      code: "git push origin main",
      desc: "Upload local commits to the remote repository.",
      platform: "Git",
    },
    {
      title: "Pull Latest Changes",
      code: "git pull origin main",
      desc: "Fetch and merge latest changes from remote.",
      platform: "Git",
    },
    {
      title: "List All Branches",
      code: "git branch -a",
      desc: "Show every local and remote branch.",
      platform: "Git",
    },
    {
      title: "View Recent History",
      code: "git log --oneline -10",
      desc: "Display the last 10 commit messages.",
      platform: "Git",
    },
  ],
  dev: [
    {
      title: "Install npm Package",
      code: "npm install <package-name>",
      desc: "Install any package from the npm registry.",
      platform: "npm",
    },
    {
      title: "Local Web Server",
      code: "python3 -m http.server 8000",
      desc: "Start a simple HTTP server on port 8000.",
      platform: "Python",
    },
    {
      title: "Run Docker Container",
      code: "docker run -it --rm <image-name>",
      desc: "Run any Docker image interactively.",
      platform: "Docker",
    },
    {
      title: "Check Port Usage",
      code: "lsof -i :3000",
      desc: "See which process uses port 3000.",
      platform: "Terminal",
    },
    {
      title: "Kill Process on Port",
      code: "kill -9 $(lsof -t -i:3000)",
      desc: "Force-kill the process on port 3000.",
      platform: "Terminal",
    },
  ],
};

const homeView = document.getElementById("home-view");
const detailView = document.getElementById("detail-view");
const catGrid = document.getElementById("cat-grid");
const itemGrid = document.getElementById("item-grid");
const detailTitle = document.getElementById("detail-title");
const detailCount = document.getElementById("detail-count");
const backBtn = document.getElementById("back-btn");
const detailSearch = document.getElementById("detail-search");
const search = document.getElementById("search");
const themeToggle = document.getElementById("theme-toggle");
const toast = document.getElementById("toast");

// Populate category counts
CATEGORIES.forEach((cat) => {
  cat.itemCount = (ITEMS[cat.id] || []).length;
});

function renderHome() {
  catGrid.innerHTML = "";
  const q = search.value.toLowerCase().trim();
  const filtered = CATEGORIES.filter(
    (c) =>
      c.title.toLowerCase().includes(q) || c.desc.toLowerCase().includes(q)
  );

  filtered.forEach((cat) => {
    const card = document.createElement("article");
    card.className = "cat-card";
    card.innerHTML = `
      <span class="cat-tag">${escapeHtml(cat.itemCount)} items</span>
      <h3 class="cat-title">${escapeHtml(cat.title)}</h3>
      <p class="cat-desc">${escapeHtml(cat.desc)}</p>
    `;
    card.addEventListener("click", () => openDetail(cat.id));
    catGrid.appendChild(card);
  });
}

let detailCategoryId = null;
let currentDetailQuery = "";

function openDetail(categoryId) {
  detailCategoryId = categoryId;
  detailTitle.textContent = CATEGORIES.find((c) => c.id === categoryId).title;
  currentDetailQuery = "";
  detailSearch.value = "";
  renderDetail();
  homeView.classList.add("hidden");
  homeView.classList.remove("active");
  detailView.classList.remove("hidden");
  detailView.classList.add("active");
  window.scrollTo(0, 0);
}

function renderDetail() {
  itemGrid.innerHTML = "";
  const items = (ITEMS[detailCategoryId] || []).filter((item) => {
    const q = currentDetailQuery.toLowerCase();
    if (!q) return true;
    return (
      item.title.toLowerCase().includes(q) ||
      item.code.toLowerCase().includes(q) ||
      item.desc.toLowerCase().includes(q) ||
      item.platform.toLowerCase().includes(q)
    );
  });

  detailCount.textContent = `${items.length} item${items.length !== 1 ? "s" : ""}`;

  if (items.length === 0) {
    itemGrid.innerHTML = `<div class="empty">No items match your search.</div>`;
    return;
  }

  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "item-card";
    card.innerHTML = `
      <span class="item-tag">${escapeHtml(item.platform)}</span>
      <h3 class="item-title">${escapeHtml(item.title)}</h3>
      <p class="item-desc">${escapeHtml(item.desc)}</p>
      <div class="code-block">${escapeHtml(item.code)}</div>
      <button class="copy-btn" data-code="${escapeHtmlAttr(item.code)}">Copy</button>
    `;
    itemGrid.appendChild(card);
  });
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function escapeHtmlAttr(str) {
  return str.replace(/"/g, "&quot;");
}

function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(() => {
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 1600);
  });
}

backBtn.addEventListener("click", () => {
  detailView.classList.add("hidden");
  detailView.classList.remove("active");
  homeView.classList.remove("hidden");
  homeView.classList.add("active");
  window.scrollTo(0, 0);
});

search.addEventListener("input", renderHome);
detailSearch.addEventListener("input", (e) => {
  currentDetailQuery = e.target.value.toLowerCase().trim();
  renderDetail();
});

itemGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".copy-btn");
  if (btn) {
    copyToClipboard(btn.dataset.code);
  }
});

themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.classList.toggle("dark");
  if (isDark) {
    document.body.style.background = "#ffffff";
    document.body.style.color = "#000000";
    document.querySelectorAll(".btn").forEach((b) => {
      b.style.background = "#ffffff";
      b.style.color = "#000000";
      b.style.borderColor = "#000000";
    });
  } else {
    document.body.style.background = "#000000";
    document.body.style.color = "#ffff00";
    document.querySelectorAll(".btn").forEach((b) => {
      b.style.background = "";
      b.style.color = "";
      b.style.borderColor = "";
    });
  }
  themeToggle.textContent = isDark ? "☀️" : "🌙";
});

document.getElementById("year").textContent = new Date().getFullYear();

// Init
renderHome();
