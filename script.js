const TOOLS = [
  {
    id: 1,
    category: "trending",
    title: "Midjourney",
    desc: "Leading AI image generator via Discord. Create stunning visuals from text prompts.",
    tags: ["AI", "Image", "Discord"],
    url: "https://midjourney.com",
    details: {
      sections: [
        {
          type: "prompts",
          title: "Prompts",
          items: [
            { title: "/imagine", desc: "Generate images from text", effect: "Creates an initial grid of 4 images from your text description." },
            { title: "/blend", desc: "Merge 2–5 images", effect: "Blends multiple uploaded images into one new composition." },
            { title: "/describe", desc: "Image to prompt", effect: "Upload an image to get 4 text prompt suggestions based on it." },
            { title: "/settings", desc: "Model preferences", effect: "Adjust model version, style, quality, and public mode." },
          ],
        },
        {
          type: "hacks",
          title: "Pro Hacks",
          items: [
            { title: "Aspect ratio", desc: "Add --ar 16:9 or --ar 3:2", effect: "Changes the shape of generated images (cinematic, portrait, square)." },
            { title: "Stylize", desc: "Add --s 50 to --s 1000", effect: "Controls how artistic vs. literal the result is. Low = literal, high = artistic." },
            { title: "Chaos", desc: "Add --c 0 to --c 100", effect: "Higher chaos = more unexpected, varied results per grid." },
            { title: "Seed", desc: "Add --seed <number>", effect: "Reproduces similar results across runs using the same seed." },
          ],
        },
      ],
    },
  },
  {
    id: 2,
    category: "ai-photo",
    title: "Leonardo.ai",
    desc: "Free AI art and image generator with canvas editor and model training.",
    tags: ["AI", "Photo", "Free Tier"],
    url: "https://leonardo.ai",
    details: {
      sections: [
        {
          type: "prompts",
          title: "Prompt Styles",
          items: [
            { title: "Photorealistic", desc: "8k, photorealistic, cinematic lighting, highly detailed", effect: "Produces lifelike photos with real-world lighting and textures." },
            { title: "3D Render", desc: "3D render, octane render, unreal engine 5, trending on artstation", effect: "Gives a polished CGI/animated movie look." },
            { title: "Anime", desc: "anime style, cel shaded, vibrant colors, detailed line art", effect: "Generates Japanese anime/manga style characters." },
            { title: "Cyberpunk", desc: "cyberpunk, neon lights, futuristic city, synthwave", effect: "Adds neon-lit dystopian sci-fi aesthetics." },
          ],
        },
        {
          type: "hacks",
          title: "Pro Hacks",
          items: [
            { title: "Canvas Editor", desc: "Use AI Canvas to inpaint/outpaint", effect: "Paint over parts of an image to regenerate them or expand the canvas beyond edges." },
            { title: "Negative Prompt", desc: "Add what you don't want in the negative field", effect: "Removes unwanted elements like blurry faces, extra fingers, or text." },
            { title: "Model Selection", desc: "Switch between Leonardo Diffusion, Absolute Reality, etc.", effect: "Each model leans toward different styles (artistic vs photoreal)." },
            { title: "Alchemy", desc: "Enable Alchemy for higher coherence", effect: "Improves prompt adherence and image quality at higher resolution." },
          ],
        },
      ],
    },
  },
  {
    id: 3,
    category: "ai-photo",
    title: "Bing Image Creator",
    desc: "Microsoft's DALL-E 3 powered image generator, free with a Microsoft account.",
    tags: ["DALL-E 3", "Microsoft", "Free"],
    url: "https://www.bing.com/images/create",
    details: {
      sections: [
        {
          type: "prompts",
          title: "Prompt Styles",
          items: [
            { title: "Disney/Pixar", desc: "Disney Pixar style 3D animation, cute character, big expressive eyes", effect: "Creates friendly, rounded 3D animated characters." },
            { title: "Oil Painting", desc: "oil painting on canvas, thick brushstrokes, impressionist", effect: "Makes images look like traditional oil paintings." },
            { title: "Cyberpunk", desc: "cyberpunk cityscape, neon, rain, futuristic", effect: "Generates neon-lit futuristic urban scenes." },
            { title: "Studio Ghibli", desc: "Studio Ghibli style, hand-drawn, lush nature, whimsical", effect: "Mimics the soft, magical anime film aesthetic." },
          ],
        },
        {
          type: "tips",
          title: "Tips",
          items: [
            { title: "Be specific", desc: "Mention lighting, mood, camera angle, and time of day", effect: "More control over the final look and atmosphere." },
            { title: "Aspect ratio", desc: "Ask for square, wide, or portrait in the prompt", effect: "Changes image dimensions for social media or wallpapers." },
            { title: "Boosts", desc: "Use Microsoft Rewards boosts for faster generation", effect: "Skips the queue and generates images immediately." },
          ],
        },
      ],
    },
  },
  {
    id: 4,
    category: "editing",
    title: "Photopea",
    desc: "Free online Photoshop alternative. Edit PSD, AI, Sketch, XD, and more in the browser.",
    tags: ["Photo", "Editor", "PSD"],
    url: "https://www.photopea.com",
    details: {
      sections: [
        {
          type: "commands",
          title: "Keyboard Shortcuts",
          items: [
            { title: "Ctrl + J", desc: "Duplicate layer", effect: "Creates a copy of the selected layer." },
            { title: "Ctrl + T", desc: "Free Transform", effect: "Scale, rotate, skew, or distort the selected layer." },
            { title: "Ctrl + Shift + U", desc: "Desaturate", effect: "Removes all color from the selection (grayscale)." },
            { title: "Ctrl + Alt + Shift + S", desc: "Export for Web", effect: "Optimizes and exports images for the web." },
            { title: "Ctrl + Z", desc: "Undo / Ctrl + Alt + Z Step Back", effect: "Reverts the last action or multiple history steps." },
          ],
        },
        {
          type: "hacks",
          title: "Editing Hacks",
          items: [
            { title: "Remove background", desc: "Use Select > Subject, then add layer mask", effect: "Isolates the main subject and hides the background." },
            { title: "Color grading", desc: "Image > Adjustments > Color Lookup / Gradient Map", effect: "Applies cinematic color tones to the whole photo." },
            { title: "Sharpen", desc: "Filter > Sharpen > Unsharp Mask", effect: "Increases edge contrast to make details pop." },
            { title: "Spot healing", desc: "Spot Healing Brush tool (J)", effect: "Removes blemishes, dust, or small unwanted objects." },
          ],
        },
      ],
    },
  },
  {
    id: 5,
    category: "editing",
    title: "Remove.bg",
    desc: "Remove image backgrounds automatically in seconds, free for standard resolution.",
    tags: ["Background", "Editor"],
    url: "https://www.remove.bg",
    details: {
      sections: [
        {
          type: "hacks",
          title: "Editing Hacks",
          items: [
            { title: "Erase/Restore", desc: "Use the brush tools after auto-removal", effect: "Manually bring back parts of the subject or clean edges." },
            { title: "New background", desc: "Click 'Edit' to add a color or image behind the subject", effect: "Instantly places your subject on a new background." },
            { title: "HD download", desc: "Create a free account for high-resolution downloads", effect: "Get full-quality transparent PNGs without watermarks." },
            { title: "Batch via API", desc: "Use the free API tier for automation", effect: "Remove backgrounds from many images programmatically." },
          ],
        },
        {
          type: "tips",
          title: "Tips",
          items: [
            { title: "High contrast edges", desc: "Works best when subject contrasts with background", effect: "Cleaner cutouts with less manual fixing needed." },
            { title: "Hair and fur", desc: "Use the restore brush on fine hair edges", effect: "Keeps delicate details instead of cutting them off." },
          ],
        },
      ],
    },
  },
  {
    id: 6,
    category: "dev",
    title: "GitHub Copilot",
    desc: "AI pair programmer that helps you write code faster inside your editor.",
    tags: ["AI", "Coding", "Extension"],
    url: "https://github.com/features/copilot",
    details: {
      sections: [
        {
          type: "commands",
          title: "Chat Commands",
          items: [
            { title: "/explain", desc: "Explain selected code", effect: "Breaks down what a code block does in plain language." },
            { title: "/fix", desc: "Fix errors in code", effect: "Suggests corrections for bugs or compiler/runtime errors." },
            { title: "/test", desc: "Generate unit tests", effect: "Writes test cases for the selected function or module." },
            { title: "/doc", desc: "Add documentation", effect: "Inserts comments and docstrings for functions and classes." },
          ],
        },
        {
          type: "tips",
          title: "Tips",
          items: [
            { title: "Inline chat", desc: "Press Ctrl+I (or Cmd+I) in VS Code", effect: "Edit code directly in place with natural language instructions." },
            { title: "Reference files", desc: "Type #filename in chat", effect: "Lets Copilot look at specific files for context." },
            { title: "Iterate", desc: "Ask follow-up questions in the same chat", effect: "Refines suggestions without restarting the conversation." },
          ],
        },
      ],
    },
  },
  {
    id: 7,
    category: "dev",
    title: "VS Code",
    desc: "Free, open-source code editor from Microsoft with a massive extension ecosystem.",
    tags: ["Editor", "IDE", "Free"],
    url: "https://code.visualstudio.com",
    details: {
      sections: [
        {
          type: "commands",
          title: "Essential Shortcuts",
          items: [
            { title: "Ctrl + P", desc: "Quick Open file", effect: "Instantly jump to any file in your project." },
            { title: "Ctrl + Shift + P", desc: "Command Palette", effect: "Access every VS Code command by name." },
            { title: "Ctrl + `/", desc: "Toggle integrated terminal", effect: "Opens/closes a terminal inside the editor." },
            { title: "Ctrl + D", desc: "Add selection to next occurrence", effect: "Selects multiple identical words for simultaneous editing." },
            { title: "Alt + Shift + F", desc: "Format document", effect: "Auto-formats your code according to installed formatters." },
          ],
        },
        {
          type: "hacks",
          title: "Pro Hacks",
          items: [
            { title: "Multi-cursor", desc: "Alt + Click to add cursors", effect: "Edit multiple lines at once in different places." },
            { title: "Zen Mode", desc: "Ctrl + K Z", effect: "Hides all UI except the editor for distraction-free coding." },
            { title: "Live Share", desc: "Install the Live Share extension", effect: "Collaborate on code in real time with teammates." },
            { title: "Snippets", desc: "Create custom snippets in User Snippets", effect: "Insert boilerplate code with short abbreviations." },
          ],
        },
      ],
    },
  },
  {
    id: 8,
    category: "dev",
    title: "Stack Overflow",
    desc: "The largest developer community for Q&A on programming and tech issues.",
    tags: ["Q&A", "Community", "Dev"],
    url: "https://stackoverflow.com",
    details: {
      sections: [
        {
          type: "tips",
          title: "Search & Asking Tips",
          items: [
            { title: "Search operators", desc: "Use [tag] keyword, is:question, is:accepted", effect: "Filters results to relevant, solved questions only." },
            { title: "Minimal reproducible example", desc: "Include code, expected vs actual output", effect: "Increases chances of getting fast, accurate answers." },
            { title: "Bounties", desc: "Offer reputation for hard questions", effect: "Attracts more expert attention to your question." },
            { title: "Duplicate search", desc: "Search before posting", effect: "Most common errors already have answers." },
          ],
        },
      ],
    },
  },
  {
    id: 9,
    category: "terminal",
    title: "curl",
    desc: "Transfer data to/from a server. Great for testing APIs and downloading files.",
    tags: ["Command", "Network", "Built-in"],
    url: "https://curl.se",
    details: {
      sections: [
        {
          type: "commands",
          title: "Common Commands",
          items: [
            { title: "curl -O <url>", desc: "Download a file", effect: "Saves the remote file locally with the same name." },
            { title: "curl -I <url>", desc: "Fetch headers only", effect: "Shows HTTP response headers without downloading the body." },
            { title: "curl -d 'data' <url>", desc: "POST data", effect: "Sends data to a server (form submission/API)." },
            { title: "curl -H 'Authorization: Bearer <token>'", desc: "Add auth header", effect: "Authenticates requests to protected APIs." },
            { title: "curl -L <url>", desc: "Follow redirects", effect: "Automatically follows HTTP 301/302 redirects." },
          ],
        },
      ],
    },
  },
  {
    id: 10,
    category: "terminal",
    title: "ffmpeg",
    desc: "The Swiss Army knife for audio and video processing from the command line.",
    tags: ["Video", "Audio", "CLI"],
    url: "https://ffmpeg.org",
    details: {
      sections: [
        {
          type: "commands",
          title: "Common Commands",
          items: [
            { title: "ffmpeg -i input.mp4 output.avi", desc: "Convert format", effect: "Changes the container/codec of a video file." },
            { title: "ffmpeg -i input.mp4 -vf scale=1280:720 output.mp4", desc: "Resize video", effect: "Scales video to 720p resolution." },
            { title: "ffmpeg -i video.mp4 -vn output.mp3", desc: "Extract audio", effect: "Pulls the audio track out of a video file." },
            { title: "ffmpeg -i input.gif -vf fps=10,scale=320:-1 output.gif", desc: "Optimize GIF", effect: "Reduces GIF size while keeping frame rate." },
            { title: "ffmpeg -i input.mkv -c copy output.mp4", desc: "Remux without re-encoding", effect: "Changes container quickly with zero quality loss." },
          ],
        },
      ],
    },
  },
  {
    id: 11,
    category: "terminal",
    title: "htop",
    desc: "Interactive process viewer and system monitor for Linux terminals.",
    tags: ["Monitor", "Linux", "CLI"],
    url: "https://htop.dev",
    details: {
      sections: [
        {
          type: "commands",
          title: "Key Controls",
          items: [
            { title: "F1 / h", desc: "Help / quit help", effect: "Shows or hides the help screen." },
            { title: "F2 / S", desc: "Setup", effect: "Opens configuration and display options." },
            { title: "F3 / /", desc: "Search process", effect: "Searches the process list by name." },
            { title: "F4 / \\", desc: "Filter process", effect: "Shows only processes matching your filter." },
            { title: "F5 / t", desc: "Tree view", effect: "Displays processes in a parent-child hierarchy." },
            { title: "F6", desc: "Sort by column", effect: "Cycles sort order (CPU, memory, PID, etc.)." },
            { title: "F7 / F8", desc: "Nice adjust", effect: "Decreases/increases process priority." },
            { title: "F9 / k", desc: "Kill process", effect: "Sends a signal to terminate the selected process." },
            { title: "F10 / q", desc: "Quit", effect: "Exits htop." },
          ],
        },
      ],
    },
  },
  {
    id: 12,
    category: "trending",
    title: "Stable Diffusion",
    desc: "Open-source text-to-image model you can run locally or in the cloud.",
    tags: ["AI", "Open Source", "Local"],
    url: "https://stability.ai",
    details: {
      sections: [
        {
          type: "prompts",
          title: "Prompt Engineering",
          items: [
            { title: "Subject", desc: "A cybernetic samurai, neon armor, cinematic", effect: "Defines the main subject and core visual elements." },
            { title: "Medium", desc: "oil painting / photograph / 3D render", effect: "Sets the artistic style and visual texture." },
            { title: "Lighting", desc: "volumetric lighting, golden hour, rim light", effect: "Controls how light interacts with the subject." },
            { title: "Quality boosters", desc: "8k, highly detailed, masterpiece, trending on artstation", effect: "Pushes the model toward higher-fidelity output." },
          ],
        },
        {
          type: "tips",
          title: "Parameters",
          items: [
            { title: "Negative prompt", desc: "ugly, blurry, low quality, extra fingers", effect: "Tells the model what to avoid in the output." },
            { title: "Steps", desc: "20–50 sampling steps", effect: "More steps usually mean more detail, but slower generation." },
            { title: "CFG Scale", desc: "7–12 prompt adherence", effect: "Higher = follows prompt more strictly; too high = overcooked." },
            { title: "Seed", desc: "Fixed number for reproducibility", effect: "Lets you regenerate nearly identical images." },
          ],
        },
      ],
    },
  },
  {
    id: 13,
    category: "ai-photo",
    title: "Craiyon",
    desc: "Formerly DALL-E Mini — a simple, free AI image generator in your browser.",
    tags: ["AI", "Free", "Browser"],
    url: "https://www.craiyon.com",
    details: {
      sections: [
        {
          type: "prompts",
          title: "Prompt Styles",
          items: [
            { title: "Drawing", desc: "pencil sketch, crayon drawing, doodle", effect: "Makes output look hand-drawn or childlike." },
            { title: "Photo", desc: "photograph, realistic, camera shot", effect: "Attempts a real-world photographic look." },
            { title: "Art", desc: "digital art, painting, illustration", effect: "Stylizes output as digital artwork." },
            { title: "None", desc: "just the subject word", effect: "Lets Craiyon choose its own random interpretation." },
          ],
        },
        {
          type: "tips",
          title: "Tips",
          items: [
            { title: "Simple phrases", desc: "Craiyon works best with short, direct descriptions", effect: "Avoids confusing the smaller model with complex prompt grammar." },
            { title: "Multiple images", desc: "It returns a 3×3 grid", effect: "Pick the best one and upscale or reroll." },
          ],
        },
      ],
    },
  },
  {
    id: 14,
    category: "editing",
    title: "Canva",
    desc: "Easy online design tool for social media, presentations, and photo editing.",
    tags: ["Design", "Templates", "Free Tier"],
    url: "https://www.canva.com",
    details: {
      sections: [
        {
          type: "hacks",
          title: "Design Hacks",
          items: [
            { title: "Magic Edit", desc: "Brush over an area and describe a replacement", effect: "AI swaps clothing, objects, or backgrounds in photos." },
            { title: "Brand Kit", desc: "Save brand colors, fonts, and logos", effect: "Applies consistent branding across all designs." },
            { title: "Remove Background", desc: "One-click background remover (Pro feature)", effect: "Instantly cuts out subjects for transparent PNGs." },
            { title: "Smart Mockups", desc: "Place designs on devices, apparel, or packaging", effect: "Shows your design in real-world contexts." },
          ],
        },
      ],
    },
  },
  {
    id: 15,
    category: "dev",
    title: "MDN Web Docs",
    desc: "The definitive resource for web development standards and references.",
    tags: ["Reference", "Web", "Free"],
    url: "https://developer.mozilla.org",
    details: {
      sections: [
        {
          type: "tips",
          title: "Usage Tips",
          items: [
            { title: "Interactive examples", desc: "Edit code live on MDN pages", effect: "Test HTML/CSS/JS snippets without leaving the browser." },
            { title: "Compatibility tables", desc: "Check browser support at the bottom of each page", effect: "Knows which browsers support a feature before using it." },
            { title: "Search filters", desc: "Filter by HTML, CSS, JavaScript, HTTP, APIs", effect: "Narrows results to the exact technology you need." },
          ],
        },
      ],
    },
  },
  {
    id: 16,
    category: "terminal",
    title: "tmux",
    desc: "Terminal multiplexer — run multiple sessions in one window and detach/reattach.",
    tags: ["Multiplexer", "CLI", "Productivity"],
    url: "https://github.com/tmux/tmux",
    details: {
      sections: [
        {
          type: "commands",
          title: "Key Bindings (prefix = Ctrl+B by default)",
          items: [
            { title: "Prefix + c", desc: "New window", effect: "Opens a fresh terminal window inside tmux." },
            { title: "Prefix + %", desc: "Split vertical", effect: "Divides the pane left/right." },
            { title: "Prefix + \"", desc: "Split horizontal", effect: "Divides the pane top/bottom." },
            { title: "Prefix + arrow keys", desc: "Navigate panes", effect: "Moves focus between split panes." },
            { title: "Prefix + d", desc: "Detach session", effect: "Leaves the session running in the background." },
            { title: "tmux attach", desc: "Reattach to a session", effect: "Returns to a previously detached tmux session." },
          ],
        },
      ],
    },
  },
];

const grid = document.getElementById("grid");
const search = document.getElementById("search");
const chips = document.querySelectorAll(".chip");
const themeToggle = document.getElementById("theme-toggle");

// Modal elements
const modal = document.getElementById("detail-modal");
const backdrop = document.getElementById("modal-backdrop");
const closeBtn = document.getElementById("modal-close");
const modalTitle = document.getElementById("modal-title");
const modalTags = document.getElementById("modal-tags");
const modalBody = document.getElementById("modal-body");
const modalVisit = document.getElementById("modal-visit");

let currentCategory = "all";
let currentQuery = "";
let activeTool = null;

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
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

function render() {
  grid.innerHTML = "";

  const filtered = TOOLS.filter((t) => {
    const matchCat = currentCategory === "all" || t.category === currentCategory;
    const q = currentQuery.toLowerCase();
    const matchQuery =
      !q ||
      t.title.toLowerCase().includes(q) ||
      t.desc.toLowerCase().includes(q) ||
      t.tags.some((tag) => tag.toLowerCase().includes(q)) ||
      (t.details && t.details.sections.some((s) =>
        s.items.some((i) => i.title.toLowerCase().includes(q) || i.desc.toLowerCase().includes(q))
      ));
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
    card.style.cursor = "pointer";

    card.innerHTML = `
      <span class="cat">${formatCategory(tool.category)}</span>
      <h3>${escapeHtml(tool.title)}</h3>
      <p>${escapeHtml(tool.desc)}</p>
      <div class="tags">
        ${tool.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}
      </div>
      <div class="card-footer">
        <span class="card-hint">Click to view commands & tips</span>
        <a class="card-link" href="${escapeHtml(tool.url)}" target="_blank" rel="noopener">Visit site →</a>
      </div>
    `;

    card.addEventListener("click", (e) => {
      // Only open modal if not clicking the external link
      if (e.target.closest(".card-link")) return;
      openModal(tool);
    });

    grid.appendChild(card);
  });
}

function openModal(tool) {
  activeTool = tool;

  modalTitle.textContent = tool.title;
  modalTags.innerHTML = tool.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("");
  modalVisit.href = tool.url;

  let sectionsHtml = "";
  tool.details.sections.forEach((section) => {
    sectionsHtml += `<div class="modal-section">
      <h3>${escapeHtml(section.title)}</h3>
      <div class="detail-list">
        ${section.items.map((item) => `
          <div class="detail-item">
            <span class="badge">${escapeHtml(item.type || section.type)}</span>
            <div class="text">
              <strong>${escapeHtml(item.title)}</strong>
              <p>${escapeHtml(item.desc)}</p>
              ${item.effect ? `<p><strong>Effect:</strong> ${escapeHtml(item.effect)}</p>` : ""}
            </div>
          </div>
        `).join("")}
      </div>
    </div>`;
  });

  modalBody.innerHTML = sectionsHtml;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  activeTool = null;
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

// Theme toggle
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") document.documentElement.classList.add("dark");

themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.classList.toggle("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  themeToggle.querySelector(".icon").textContent = isDark ? "☀️" : "🌙";
});

// Modal close handlers
closeBtn.addEventListener("click", closeModal);
backdrop.addEventListener("click", closeModal);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
});

document.getElementById("year").textContent = new Date().getFullYear();

// Initial render
render();
