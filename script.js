const CATEGORIES = [
  { id: "ai-image", title: "AI Image Prompts", desc: "Copy-paste prompts for Midjourney, Stable Diffusion, DALL-E, Leonardo, or any AI image generator." },
  { id: "ai-text", title: "AI Text Prompts", desc: "Prompts for ChatGPT, Claude, Llama, or any LLM — writing, coding, summarizing, roleplay." },
  { id: "ai-code", title: "AI Coding Models", desc: "Every major AI coding model — how to prompt, run, and use them for software development." },
  { id: "terminal", title: "Terminal Commands", desc: "Raw shell commands for curl, ffmpeg, tar, chmod, and general terminal use." },
  { id: "git", title: "Git Commands", desc: "Essential git workflows — init, clone, commit, push, pull, branches, history." },
  { id: "dev", title: "Dev & Server", desc: "npm, python, docker, Node.js, pip, SSH, and general development one-liners." },
  { id: "database", title: "Database Commands", desc: "SQL, MongoDB, Redis, PostgreSQL, MySQL — queries and admin one-liners." },
  { id: "docker", title: "Docker & Containers", desc: "Docker build, run, ps, images, volumes, networks, compose commands." },
  { id: "kubernetes", title: "Kubernetes (kubectl)", desc: "kubectl get, apply, delete, logs, exec, deploy, scale, namespace commands." },
  { id: "aws", title: "AWS Cloud CLI", desc: "AWS CLI — ec2, s3, lambda, iam, cloudwatch, route53, vpc commands." },
  { id: "cybersecurity", title: "Cybersecurity", desc: "nmap, openssl, netstat, tcpdump, hashcat, john the ripper commands." },
  { id: "ai-video", title: "AI Video Generation", desc: "Prompts and tools for Runway, Pika, Luma, Sora, Kling, and AI video creation." },
  { id: "ai-audio", title: "AI Audio & Music", desc: "Prompts and tools for ElevenLabs, Suno, Udio, AIVA, and AI voice/music generation." },
  { id: "flags", title: "CLI Flags Reference", desc: "Common command-line flags — what each flag does across tools." },
];

const ITEMS = {
  // ================= AI IMAGE PROMPTS (26) =================
  "ai-image": [
    { title: "Photorealistic Portrait", code: "photorealistic portrait of a person, 85mm lens, f/1.8, soft natural lighting, shallow depth of field, highly detailed skin texture, cinematic color grading, 8k, masterpiece --ar 4:5 --style raw", desc: "Lifelike human portrait with camera-lens realism.", platform: "Midjourney, Stable Diffusion, DALL-E" },
    { title: "Cyberpunk Cityscape", code: "cyberpunk cityscape at night, neon signs, rain-slicked streets, volumetric fog, wide angle, cinematic lighting, trending on artstation, hyper-detailed, futuristic --ar 16:9", desc: "Neon-lit dystopian urban scene.", platform: "Midjourney, Stable Diffusion" },
    { title: "Minimalist Logo", code: "minimalist logo design, flat vector, single color, white background, modern typography, scalable, professional branding, simple geometric shapes", desc: "Clean logo mark suitable for vector export.", platform: "DALL-E, Leonardo.ai" },
    { title: "Studio Ghibli Landscape", code: "studio ghibli style landscape, lush green hills, hand-painted, soft pastel colors, whimsical atmosphere, cozy, detailed background, anime film still", desc: "Soft, hand-drawn anime environment.", platform: "Midjourney, Stable Diffusion" },
    { title: "Cybernetic Samurai", code: "cybernetic samurai warrior, neon armor, katana, futuristic tokyo background, cinematic, highly detailed, digital art, sharp focus, 8k --ar 3:4", desc: "Sci-fi character with traditional Japanese influence.", platform: "Midjourney, Stable Diffusion" },
    { title: "Product Photography", code: "professional product photography, sleek watch on white studio background, softbox lighting, high-end commercial, macro lens, sharp focus, 8k", desc: "Clean commercial product shot for e-commerce.", platform: "DALL-E, Stable Diffusion" },
    { title: "Fantasy Dragon", code: "epic fantasy dragon, scales glowing, flying over mountain castle, dramatic lighting, digital painting, trending on artstation, highly detailed --ar 16:9", desc: "Majestic fantasy creature in cinematic setting.", platform: "Midjourney, Stable Diffusion" },
    { title: "Cyberpunk Anime Girl", code: "cyberpunk anime girl, neon hair, futuristic city background, synthwave palette, detailed line art, cel shaded, 8k", desc: "Anime-style character in cyberpunk setting.", platform: "Niji, Midjourney" },
    { title: "Architectural Interior", code: "modern minimalist living room interior, floor-to-ceiling windows, natural light, scandinavian design, 8k, architectural digest style", desc: "Clean interior design visualization.", platform: "Stable Diffusion, DALL-E" },
    { title: "Macro Insect Photography", code: "macro photography of a butterfly on flower, extreme detail, compound eyes, delicate wings, natural lighting, 100mm macro lens, 8k", desc: "Extreme close-up nature shot.", platform: "DALL-E, Midjourney" },
    { title: "Neon Nocturne Portrait", code: "portrait in neon lighting, cyberpunk aesthetic, rainy street, reflections, moody, cinematic, 85mm, f/1.4, color graded", desc: "Moody neon portrait with urban atmosphere.", platform: "Midjourney" },
    { title: "Steampunk Airship", code: "steampunk airship, brass gears, clouds, victorian era, flying machine, detailed illustration, sepia tones, 8k", desc: "Victorian-era flying vessel artwork.", platform: "Stable Diffusion, Midjourney" },
    { title: "Underwater Scene", code: "underwater coral reef, colorful fish, sun rays penetrating water, bubbles, macro photography, vibrant, 8k", desc: "Vibrant underwater marine life scene.", platform: "DALL-E, Midjourney" },
    { title: "Cybernetic Eye", code: "extreme close-up cybernetic eye, mechanical iris, glowing blue pupil, sci-fi, highly detailed, macro, 8k", desc: "Sci-fi cybernetic body part close-up.", platform: "Midjourney, Stable Diffusion" },
    { title: "Minimalist Poster", code: "minimalist movie poster, bold typography, single central image, flat design, limited color palette, professional", desc: "Clean graphic design poster.", platform: "DALL-E, Leonardo.ai" },
    { title: "Ancient Ruins", code: "ancient jungle ruins, overgrown temples, moss-covered stone, mysterious atmosphere, cinematic, wide shot, 8k", desc: "Mysterious archaeological site environment.", platform: "Midjourney, Stable Diffusion" },
    { title: "Futuristic Weapon", code: "futuristic plasma rifle, sci-fi weapon design, glowing energy cell, detailed concept art, white background, 8k", desc: "Sci-fi weapon concept art.", platform: "Midjourney, Stable Diffusion" },
    { title: "Cozy Cabin", code: "cozy cabin in snowy mountains, warm light from windows, smoke from chimney, winter scene, hyper-realistic, 8k", desc: "Warm winter cabin atmosphere.", platform: "DALL-E, Stable Diffusion" },
    { title: "Cyberpunk Street Food", code: "cyberpunk street food stall, neon signs, steam, crowded asian market, cinematic lighting, 8k, detailed", desc: "Busy cyberpunk food market scene.", platform: "Midjourney" },
    { title: "Abstract Fluid Art", code: "abstract fluid art, swirling colors, liquid gold and blue, macro, 8k, vibrant, mesmerizing", desc: "Colorful abstract liquid artwork.", platform: "DALL-E, Stable Diffusion" },
    { title: "Retro Video Game Scene", code: "retro 16-bit video game scene, pixel art, fantasy village, vibrant colors, detailed sprites, nostalgic", desc: "Classic pixel art game environment.", platform: "Leonardo.ai, Midjourney" },
    { title: "Cybernetic Wolf", code: "cybernetic robotic wolf, glowing red eyes, mechanical fur, sci-fi, detailed concept art, 8k --ar 3:2", desc: "Robotic animal concept art.", platform: "Midjourney, Stable Diffusion" },
    { title: "Luxury Car Render", code: "luxury sports car, matte black finish, studio lighting, professional automotive photography, 8k, sharp reflections", desc: "High-end car product render.", platform: "Stable Diffusion, DALL-E" },
    { title: "Mystical Forest", code: "mystical enchanted forest, glowing mushrooms, ethereal light, fog, fantasy, highly detailed, 8k", desc: "Magical fantasy forest environment.", platform: "Midjourney, Stable Diffusion" },
    { title: "Cyberpunk Restaurant", code: "cyberpunk futuristic restaurant, holographic menus, neon, robotic servers, cinematic, detailed interior, 8k", desc: "Futuristic dining establishment interior.", platform: "Midjourney, Stable Diffusion" },
    { title: "Vintage Travel Poster", code: "vintage travel poster, 1930s style, tropical beach, bold typography, retro color palette, illustrative", desc: "Classic retro travel advertisement.", platform: "DALL-E, Leonardo.ai" },
  ],

  // ================= AI TEXT PROMPTS (26) =================
  "ai-text": [
    { title: "Explain Like I'm 5", code: "Explain [TOPIC] like I'm 5 years old. Use simple analogies, avoid jargon, and keep it under 200 words.", desc: "Break down any complex topic into simple terms.", platform: "Any LLM" },
    { title: "Professional Email", code: "Write a professional email to [RECIPIENT] regarding [SUBJECT]. Keep it under 150 words, polite but direct, with a clear call to action.", desc: "Draft workplace emails quickly.", platform: "Any LLM" },
    { title: "Code Review", code: "Review the following code for bugs, security issues, and performance problems. Suggest specific optimizations with before/after examples:\n\n[PASTE CODE HERE]", desc: "Get a code audit from an AI.", platform: "Any LLM" },
    { title: "Article Summary", code: "Summarize the following article into 5 bullet points. Focus on the key takeaways and actionable insights:\n\n[PASTE ARTICLE TEXT]", desc: "Condense long-form content fast.", platform: "Any LLM" },
    { title: "Interview Practice", code: "Act as a senior [ROLE] interviewer. Ask me one interview question at a time, wait for my answer, then give feedback before moving to the next question. Start with the first question.", desc: "Practice job interviews with an AI.", platform: "Any LLM" },
    { title: "SQL Query Generator", code: "Write a SQL query to [DESCRIBE WHAT YOU WANT]. Use [TABLE NAME] table. Include proper joins, indexes, and explain the query plan.", desc: "Generate optimized SQL queries from natural language.", platform: "Any LLM" },
    { title: "Python Script Writer", code: "Write a Python script that [DESCRIBE FUNCTIONALITY]. Include error handling, type hints, docstrings, and unit tests.", desc: "Generate complete Python scripts with best practices.", platform: "Any LLM" },
    { title: "Meeting Notes Cleaner", code: "Clean up these rough meeting notes into organized action items, decisions, and next steps with owners and deadlines:\n\n[PASTE NOTES]", desc: "Transform messy notes into structured meeting output.", platform: "Any LLM" },
    { title: "Travel Itinerary", code: "Create a 5-day travel itinerary for [DESTINATION] for a [TRAVELER TYPE] including restaurants, activities, and estimated costs.", desc: "Plan detailed travel trips with AI.", platform: "Any LLM" },
    { title: "Resume Optimizer", code: "Optimize this resume for a [JOB TITLE] position. Improve bullet points, add keywords from the job description, and make it ATS-friendly:\n\n[PASTE RESUME]", desc: "Improve resumes for job applications.", platform: "Any LLM" },
    { title: "Workout Plan", code: "Create a 4-week workout plan for [FITNESS GOAL] with [EXPERIENCE LEVEL] experience, [DAYS_PER_WEEK] days per week, including exercises, sets, and reps.", desc: "Generate personalized fitness programs.", platform: "Any LLM" },
    { title: "Meal Planner", code: "Create a weekly meal plan for [DIETARY PREFERENCE] with [CALORIES] calories per day. Include breakfast, lunch, dinner, and snacks with grocery list.", desc: "Plan meals with shopping lists.", platform: "Any LLM" },
    { title: "Study Guide Creator", code: "Create a comprehensive study guide for [SUBJECT] exam. Include key concepts, practice questions, mnemonics, and a study schedule.", desc: "Build study materials for exams.", platform: "Any LLM" },
    { title: "Content Calendar", code: "Create a 4-week social media content calendar for [BUSINESS TYPE] on [PLATFORM]. Include post ideas, captions, and hashtags.", desc: "Plan social media content strategy.", platform: "Any LLM" },
    { title: "Legal Document Review", code: "Review this [DOCUMENT TYPE] and highlight any concerning clauses, missing protections, or unfavorable terms:\n\n[PASTE DOCUMENT]", desc: "Get AI assistance reviewing legal documents.", platform: "Any LLM" },
    { title: "API Documentation", code: "Write comprehensive API documentation for [ENDPOINT] including request/response examples, authentication, error codes, and rate limits.", desc: "Generate technical API docs.", platform: "Any LLM" },
    { title: "Bug Explainer", code: "Explain this error message and suggest 3 possible fixes:\n\n[ERROR MESSAGE]\n\n[CODE SNIPPET]", desc: "Debug errors with AI assistance.", platform: "Any LLM" },
    { title: "Poem Writer", code: "Write a [TYPE] poem about [TOPIC] in the style of [POET]. Use [TONE] tone and [LENGTH] length.", desc: "Generate creative poetry.", platform: "Any LLM" },
    { title: "Story Generator", code: "Write a short story about [PREMISE] with [CHARACTER] as the protagonist. Setting: [SETTING]. Tone: [TONE]. Length: [LENGTH].", desc: "Create fictional stories with AI.", platform: "Any LLM" },
    { title: "Language Tutor", code: "Teach me [LANGUAGE]. Start with basic phrases, pronunciation guide, and common vocabulary. Include practice exercises.", desc: "Learn new languages with AI tutoring.", platform: "Any LLM" },
    { title: "Investment Analyzer", code: "Analyze this investment opportunity: [DESCRIPTION]. Consider risks, returns, market conditions, and provide a recommendation.", desc: "Get AI investment analysis.", platform: "Any LLM" },
    { title: "Book Outline", code: "Create a detailed book outline for [GENRE] book about [PREMISE]. Include chapter summaries, character arcs, and plot points.", desc: "Plan book structure with AI.", platform: "Any LLM" },
    { title: "Chord Progression", code: "Suggest a chord progression for [MOOD] song in [KEY] with [GENRE] style. Include Roman numeral analysis.", desc: "Generate music theory ideas.", platform: "Any LLM" },
    { title: "Workout Log Analyzer", code: "Analyze this workout log and suggest improvements for [GOAL]:\n\n[PASTE WORKOUT LOG]", desc: "Get fitness progress insights.", platform: "Any LLM" },
    { title: "Technical Blog Writer", code: "Write a technical blog post about [TOPIC] for [AUDIENCE]. Include code examples, best practices, and a conclusion. Length: [LENGTH] words.", desc: "Generate developer-focused blog content.", platform: "Any LLM" },
    { title: "README Generator", code: "Write a professional README.md for a [LANGUAGE] project called [PROJECT NAME]. Include installation, usage, examples, contributing, and license sections.", desc: "Create project documentation.", platform: "Any LLM" },
  ],

  // ================= AI CODING MODELS (30) =================
  "ai-code": [
    { title: "GitHub Copilot Chat", code: "/explain\n\nExplain how this function works:\n\n[PASTE CODE]", desc: "Ask Copilot to explain selected code in plain language.", platform: "VS Code, JetBrains, Neovim" },
    { title: "GitHub Copilot Fix", code: "/fix\n\nFix the bug in this code:\n\n[PASTE CODE]", desc: "Ask Copilot to suggest bug fixes.", platform: "VS Code, JetBrains" },
    { title: "GitHub Copilot Tests", code: "/test\n\nGenerate unit tests for:\n\n[PASTE CODE]", desc: "Ask Copilot to write test cases.", platform: "VS Code, JetBrains" },
    { title: "Cursor Composer", code: "@codebase\n\nRefactor [FEATURE] across the entire codebase. Show me the files that need changing.", desc: "Use Cursor's Composer to edit multiple files at once.", platform: "Cursor" },
    { title: "Cursor Chat", code: "@docs\n\nHow do I implement [FEATURE] using [LIBRARY]?", desc: "Ask Cursor with documentation context.", platform: "Cursor" },
    { title: "Claude 3.5 Sonnet Code", code: "Write production-ready [LANGUAGE] code for [FEATURE]. Include error handling, type hints, and comprehensive comments.", desc: "Use Claude for software development tasks.", platform: "Anthropic Console, Slack, Poe" },
    { title: "GPT-4o Code", code: "Implement [FEATURE] in [LANGUAGE]. Follow best practices, include unit tests, and explain the design decisions.", desc: "Use OpenAI GPT-4o for coding.", platform: "ChatGPT, API" },
    { title: "Code Llama 70B", code: "You are an expert [LANGUAGE] developer. Write [FEATURE] with optimal performance. Include inline documentation.\n\nRequirements: [REQUIREMENTS]", desc: "Run Meta's Code Llama 70B for complex coding.", platform: "Ollama, Hugging Face, Together AI" },
    { title: "StarCoder 15B", code: "Generate a [LANGUAGE] function that [DOES WHAT]. Include parameter validation and return type hints.", desc: "Use ServiceNow's StarCoder for code generation.", platform: "Hugging Face, Ollama" },
    { title: "DeepSeek Coder 33B", code: "Write [LANGUAGE] code to solve [PROBLEM]. Optimize for time and space complexity. Include test cases.", desc: "Use DeepSeek's coding model for algorithms.", platform: "DeepSeek, Ollama, API" },
    { title: "Codestral (Mistral)", code: "Complete this [LANGUAGE] code snippet:\n\n[PARTIAL CODE]\n\nFollow the existing style and patterns.", desc: "Use Mistral's code-specialized model.", platform: "Mistral API, La Plateforme" },
    { title: "Qwen2.5-Coder", code: "Implement [FEATURE] in [LANGUAGE] with clean architecture. Include error handling and logging.", desc: "Use Alibaba's Qwen coding model.", platform: "Qwen Chat, API, Ollama" },
    { title: "Phind CodeLlama", code: "Debug this [LANGUAGE] error:\n\n[ERROR MESSAGE]\n\n[CODE]", desc: "Use Phind's model optimized for debugging.", platform: "Phind, Hugging Face" },
    { title: "WizardCoder", code: "Write a [LANGUAGE] script to [TASK]. Include comments explaining each step.", desc: "Use WizardLM's code model.", platform: "Hugging Face, Ollama" },
    { title: "Tabnine Autocomplete", code: "// Write a function to [TASK]\nfunction [NAME]() {", desc: "Let Tabnine autocomplete your code in-editor.", platform: "VS Code, JetBrains, Vim, Emacs" },
    { title: "Amazon CodeWhisperer", code: "// [DESCRIPTION OF WHAT CODE SHOULD DO]", desc: "Use CodeWhisperer's inline suggestions in IDE.", platform: "VS Code, JetBrains, CLI" },
    { title: "Sourcegraph Cody", code: "@repo\n\nFind all places where [FUNCTION] is used and suggest a refactor.", desc: "Use Cody with full repository context.", platform: "VS Code, JetBrains, Web" },
    { title: "Replit Ghostwriter", code: "Explain this code and suggest improvements:\n\n[PASTE CODE]", desc: "Use Ghostwriter in Replit IDE.", platform: "Replit" },
    { title: "Aider CLI", code: "aider --add [FILE].py\n\nRefactor [FILE] to use [PATTERN].", desc: "Use Aider for terminal-based AI pair programming.", platform: "Terminal (pip install aider-chat)" },
    { title: "Continue.dev", code: "@codebase\n\nHow does authentication work in this project?", desc: "Use Continue as an open-source AI coding assistant.", platform: "VS Code, JetBrains" },
    { title: "Ollama Run Model", code: "ollama run codellama:70b\n\nWrite a Python function to [TASK]", desc: "Run coding models locally with Ollama.", platform: "Terminal (Ollama)" },
    { title: "Ollama List Models", code: "ollama list", desc: "See all models downloaded locally.", platform: "Terminal (Ollama)" },
    { title: "Ollama Pull Model", code: "ollama pull deepseek-coder:33b", desc: "Download a coding model to run locally.", platform: "Terminal (Ollama)" },
    { title: "LM Studio", code: "Load a GGUF coding model (e.g., Code Llama, Qwen) and chat in the UI.", desc: "Run local LLMs with a GUI.", platform: "LM Studio (Desktop)" },
    { title: "Hugging Face Inference", code: "curl -X POST https://api-inference.huggingface.co/models/codellama/CodeLlama-70b-Instruct-hf -H \"Authorization: Bearer $HF_TOKEN\" -H \"Content-Type: application/json\" -d '{\"inputs\": \"def hello(): pass\"}'", desc: "Query coding models via Hugging Face API.", platform: "Hugging Face API" },
    { title: "Together AI Code", code: "curl https://api.together.xyz/v1/chat/completions -H \"Authorization: Bearer $TOGETHER_API_KEY\" -H \"Content-Type: application/json\" -d '{\"model\": \"codellama/CodeLlama-70b-Instruct-hf\", \"messages\": [{\"role\": \"user\", \"content\": \"Write a Python scraper\"}]}'", desc: "Use Together AI's inference API for code models.", platform: "Together AI API" },
    { title: "Anyscale Endpoints", code: "curl https://api.endpoints.anyscale.com/v1/chat/completions -H \"Authorization: Bearer $ANYSCALE_TOKEN\" -d '{\"model\": \"codellama-70b-instruct\", \"messages\": [{\"role\": \"user\", \"content\": \"Refactor this code\"}]}'", desc: "Run open-source models via Anyscale.", platform: "Anyscale API" },
    { title: "Gemini Code Assist", code: "/generate\n\nCreate a [LANGUAGE] module for [FEATURE] with tests.", desc: "Use Google's Gemini for coding assistance.", platform: "Android Studio, Firebase, Web" },
    { title: "Amazon Q Developer", code: "/dev\n\nGenerate unit tests for the [SERVICE] Lambda function.", desc: "Use AWS's AI coding assistant.", platform: "VS Code, JetBrains, CLI" },
    { title: "Codeium", code: "// Implement [FEATURE] using [LANGUAGE]\n// Requirements: [REQS]", desc: "Use Codeium's free AI autocomplete.", platform: "VS Code, JetBrains, Vim, Emacs" },
    { title: "Cursor AI Edits", code: "Cmd+K (Mac) / Ctrl+K (Win)\n\nChange [FUNCTION] to use async/await instead of callbacks.", desc: "Use Cursor's inline edit shortcut.", platform: "Cursor" },
    { title: "Supermaven", code: "// Type naturally and let Supermaven predict the next 50+ lines", desc: "Use Supermaven's fast code autocomplete.", platform: "VS Code, JetBrains" },
    { title: "FauxPilot", code: "Run locally with self-hosted models for private code completion.", desc: "Open-source GitHub Copilot alternative.", platform: "Local (Docker)" },
    { title: "Blackbox AI", code: "Ask Blackbox to convert [LANGUAGE] code to [TARGET LANGUAGE].", desc: "Use Blackbox for code translation and generation.", platform: "Web, VS Code" },
  ],

  // ================= TERMINAL COMMANDS (50+) =================
  "terminal": [
    { title: "Check HTTP Headers", code: "curl -I https://example.com", desc: "View HTTP response headers without downloading the body.", platform: "Terminal" },
    { title: "POST JSON to API", code: "curl -X POST -H \"Content-Type: application/json\" -d '{\"key\":\"value\"}' https://api.example.com/endpoint", desc: "Send JSON data to any API endpoint.", platform: "Terminal" },
    { title: "Download a File", code: "curl -O https://example.com/file.zip", desc: "Download a file from any URL.", platform: "Terminal" },
    { title: "Resume Download", code: "curl -C - -O https://example.com/largefile.zip", desc: "Resume an interrupted download.", platform: "Terminal" },
    { title: "Limit Download Rate", code: "curl --limit-rate 100K -O https://example.com/file.zip", desc: "Throttle download speed to 100KB/s.", platform: "Terminal" },
    { title: "Resize Video to 720p", code: "ffmpeg -i input.mp4 -vf \"scale=1280:720\" output.mp4", desc: "Scale any video to 720p resolution.", platform: "ffmpeg" },
    { title: "Extract Audio from Video", code: "ffmpeg -i input.mp4 -vn output.mp3", desc: "Pull the audio track out of a video file.", platform: "ffmpeg" },
    { title: "Convert Video Format", code: "ffmpeg -i input.mkv -c copy output.mp4", desc: "Remux video to MP4 without re-encoding.", platform: "ffmpeg" },
    { title: "Compress a Folder", code: "tar -czvf archive.tar.gz /path/to/folder", desc: "Compress a directory into a .tar.gz archive.", platform: "Terminal" },
    { title: "Extract tar.gz", code: "tar -xzvf archive.tar.gz", desc: "Extract a .tar.gz archive.", platform: "Terminal" },
    { title: "Make Script Executable", code: "chmod +x script.sh", desc: "Give execute permissions to a shell script.", platform: "Terminal" },
    { title: "Find Large Files", code: "du -ah . | sort -rh | head -20", desc: "List the 20 largest files/folders in current directory.", platform: "Terminal" },
    { title: "Kill Process by Port", code: "kill -9 $(lsof -t -i:3000)", desc: "Force-kill the process occupying port 3000.", platform: "Terminal" },
    { title: "Check Disk Usage", code: "df -h", desc: "Show disk space usage in human-readable format.", platform: "Terminal" },
    { title: "Show Memory Usage", code: "free -h", desc: "Display memory usage statistics.", platform: "Terminal" },
    { title: "List Running Processes", code: "ps aux", desc: "Show all running processes with details.", platform: "Terminal" },
    { title: "Search Files by Name", code: "find . -name \"*.log\"", desc: "Find all files matching a name pattern.", platform: "Terminal" },
    { title: "Search File Contents", code: "grep -r \"pattern\" /path/to/dir", desc: "Search for text inside files recursively.", platform: "Terminal" },
    { title: "Case-Insensitive Search", code: "grep -ri \"pattern\" /path/to/dir", desc: "Search text ignoring case.", platform: "Terminal" },
    { title: "Check Network Connections", code: "netstat -tulpn", desc: "Show all active network connections and listening ports.", platform: "Terminal" },
    { title: "Check Open Ports", code: "ss -tulpn", desc: "Display listening ports and socket statistics.", platform: "Terminal" },
    { title: "View System Uptime", code: "uptime", desc: "Show how long the system has been running.", platform: "Terminal" },
    { title: "Who Am I", code: "whoami", desc: "Print the current username.", platform: "Terminal" },
    { title: "Print Working Directory", code: "pwd", desc: "Show the current directory path.", platform: "Terminal" },
    { title: "List Files Detailed", code: "ls -la", desc: "List all files including hidden with permissions.", platform: "Terminal" },
    { title: "Create Directory", code: "mkdir -p path/to/dir", desc: "Create directories including parents if needed.", platform: "Terminal" },
    { title: "Remove Directory Recursively", code: "rm -rf /path/to/dir", desc: "Force remove a directory and all contents.", platform: "Terminal" },
    { title: "Copy Files", code: "cp -r source/ destination/", desc: "Copy directories recursively.", platform: "Terminal" },
    { title: "Move or Rename Files", code: "mv old_name new_name", desc: "Move or rename files and directories.", platform: "Terminal" },
    { title: "View File Contents", code: "cat filename.txt", desc: "Display the contents of a file.", platform: "Terminal" },
    { title: "Tail Log File", code: "tail -f /var/log/syslog", desc: "Follow a log file in real-time.", platform: "Terminal" },
    { title: "Head File", code: "head -n 20 filename.txt", desc: "Show the first 20 lines of a file.", platform: "Terminal" },
    { title: "Count Lines", code: "wc -l filename.txt", desc: "Count the number of lines in a file.", platform: "Terminal" },
    { title: "Check File Type", code: "file filename", desc: "Identify the type of a file.", platform: "Terminal" },
    { title: "Change File Owner", code: "chown user:group filename", desc: "Change the owner and group of a file.", platform: "Terminal" },
    { title: "Symbolic Link", code: "ln -s /path/to/target /path/to/link", desc: "Create a symbolic link.", platform: "Terminal" },
    { title: "Disk Usage by Directory", code: "du -sh *", desc: "Show size of each item in current directory.", platform: "Terminal" },
    { title: "Ping Host", code: "ping -c 4 example.com", desc: "Send 4 packets to a host to test connectivity.", platform: "Terminal" },
    { title: "Trace Route", code: "traceroute example.com", desc: "Show network path to a destination.", platform: "Terminal" },
    { title: "DNS Lookup", code: "nslookup example.com", desc: "Query DNS records for a domain.", platform: "Terminal" },
    { title: "Reverse DNS", code: "dig -x 8.8.8.8", desc: "Perform a reverse DNS lookup on an IP.", platform: "Terminal" },
    { title: "System Monitor", code: "htop", desc: "Interactive process viewer and system monitor.", platform: "Terminal" },
    { title: "Mount Filesystem", code: "mount /dev/sdb1 /mnt/data", desc: "Mount a storage device to a directory.", platform: "Terminal" },
    { title: "Unmount Filesystem", code: "umount /mnt/data", desc: "Unmount a mounted storage device.", platform: "Terminal" },
    { title: "Check Mounted Drives", code: "lsblk", desc: "List block devices and mount points.", platform: "Terminal" },
  ],

  // ================= GIT COMMANDS (30) =================
  "git": [
    { title: "Initialize Repository", code: "git init", desc: "Start a new git repository in the current folder.", platform: "Git" },
    { title: "Clone Repository", code: "git clone https://github.com/user/repo.git", desc: "Download a copy of any remote repository.", platform: "Git" },
    { title: "Stage and Commit", code: "git add . && git commit -m \"descriptive commit message\"", desc: "Stage all changes and commit in one line.", platform: "Git" },
    { title: "Push to Remote", code: "git push origin main", desc: "Upload local commits to the remote repository.", platform: "Git" },
    { title: "Pull Latest Changes", code: "git pull origin main", desc: "Fetch and merge latest changes from remote.", platform: "Git" },
    { title: "List All Branches", code: "git branch -a", desc: "Show every local and remote branch.", platform: "Git" },
    { title: "View Recent History", code: "git log --oneline -10", desc: "Display the last 10 commit messages.", platform: "Git" },
    { title: "Undo Last Commit (keep changes)", code: "git reset --soft HEAD~1", desc: "Uncommit the last commit but keep changes staged.", platform: "Git" },
    { title: "Create New Branch", code: "git checkout -b feature-branch", desc: "Create and switch to a new branch.", platform: "Git" },
    { title: "Switch Branch", code: "git checkout main", desc: "Switch to an existing branch.", platform: "Git" },
    { title: "Merge Branch", code: "git merge feature-branch", desc: "Merge a feature branch into current branch.", platform: "Git" },
    { title: "Delete Branch", code: "git branch -d feature-branch", desc: "Delete a local branch after merging.", platform: "Git" },
    { title: "Stash Changes", code: "git stash", desc: "Temporarily save uncommitted changes.", platform: "Git" },
    { title: "Pop Stashed Changes", code: "git stash pop", desc: "Restore the most recent stashed changes.", platform: "Git" },
    { title: "Show Unstaged Changes", code: "git diff", desc: "Show changes not yet staged for commit.", platform: "Git" },
    { title: "Show Staged Changes", code: "git diff --cached", desc: "Show changes staged for the next commit.", platform: "Git" },
    { title: "Check Repository Status", code: "git status", desc: "Show the working tree status.", platform: "Git" },
    { title: "View Remote Repositories", code: "git remote -v", desc: "Show configured remote repository URLs.", platform: "Git" },
    { title: "Add Remote Repository", code: "git remote add origin https://github.com/user/repo.git", desc: "Link a remote repository to local.", platform: "Git" },
    { title: "Tag a Release", code: "git tag v1.0.0", desc: "Create a version tag for a release.", platform: "Git" },
    { title: "Push Tags", code: "git push origin --tags", desc: "Upload all tags to remote repository.", platform: "Git" },
    { title: "Rebase Branch", code: "git rebase main", desc: "Reapply commits on top of another base branch.", platform: "Git" },
    { title: "Cherry-pick Commit", code: "git cherry-pick <commit-hash>", desc: "Apply a specific commit from another branch.", platform: "Git" },
    { title: "View Commit History Graph", code: "git log --graph --oneline --all", desc: "Visualize the commit history graph.", platform: "Git" },
    { title: "Amend Last Commit", code: "git commit --amend -m \"new message\"", desc: "Modify the most recent commit message or content.", platform: "Git" },
    { title: "Reset Hard", code: "git reset --hard HEAD~1", desc: "Move HEAD back and discard all changes (destructive).", platform: "Git" },
    { title: "Show Remote Info", code: "git remote show origin", desc: "Show detailed information about a remote.", platform: "Git" },
    { title: "Fetch All Remotes", code: "git fetch --all", desc: "Fetch updates from all remotes without merging.", platform: "Git" },
    { title: "Prune Deleted Branches", code: "git remote prune origin", desc: "Remove local references to deleted remote branches.", platform: "Git" },
    { title: "Ignore File Temporarily", code: "git update-index --assume-unchanged <file>", desc: "Stop tracking changes to a file temporarily.", platform: "Git" },
    { title: "List Stashed Changes", code: "git stash list", desc: "Show all stashed changesets.", platform: "Git" },
  ],

  // ================= DEV & SERVER (30) =================
  "dev": [
    { title: "Install npm Package", code: "npm install <package-name>", desc: "Install any package from the npm registry.", platform: "npm" },
    { title: "Install npm Package as Dev Dependency", code: "npm install --save-dev <package-name>", desc: "Install a package only for development.", platform: "npm" },
    { title: "Initialize npm Project", code: "npm init -y", desc: "Create a package.json with default settings.", platform: "npm" },
    { title: "Local Web Server", code: "python3 -m http.server 8000", desc: "Start a simple HTTP server on port 8000.", platform: "Python" },
    { title: "Run Docker Container", code: "docker run -it --rm <image-name>", desc: "Run any Docker image interactively.", platform: "Docker" },
    { title: "Check Port Usage", code: "lsof -i :3000", desc: "See which process uses port 3000.", platform: "Terminal" },
    { title: "Kill Process on Port", code: "kill -9 $(lsof -t -i:3000)", desc: "Force-kill the process on port 3000.", platform: "Terminal" },
    { title: "Create React App", code: "npx create-react-app my-app", desc: "Scaffold a new React application.", platform: "npm" },
    { title: "Run Node Script", code: "node script.js", desc: "Execute a JavaScript file with Node.js.", platform: "Node.js" },
    { title: "Check Node Version", code: "node --version", desc: "Display the installed Node.js version.", platform: "Node.js" },
    { title: "Check npm Version", code: "npm --version", desc: "Display the installed npm version.", platform: "npm" },
    { title: "Update npm Packages", code: "npm update", desc: "Update all packages to latest versions.", platform: "npm" },
    { title: "List Installed Packages", code: "npm list --depth=0", desc: "Show top-level installed packages.", platform: "npm" },
    { title: "Run Python Script", code: "python3 script.py", desc: "Execute a Python file.", platform: "Python" },
    { title: "Create Python Virtual Env", code: "python3 -m venv venv", desc: "Create an isolated Python environment.", platform: "Python" },
    { title: "Activate Virtual Env (Linux/Mac)", code: "source venv/bin/activate", desc: "Activate a Python virtual environment.", platform: "Python" },
    { title: "Activate Virtual Env (Windows)", code: "venv\\Scripts\\activate", desc: "Activate a Python virtual environment on Windows.", platform: "Python" },
    { title: "Install Python Package", code: "pip install <package-name>", desc: "Install a package from PyPI.", platform: "pip" },
    { title: "Freeze Python Dependencies", code: "pip freeze > requirements.txt", desc: "Save installed packages to requirements file.", platform: "pip" },
    { title: "SSH into Remote Server", code: "ssh user@hostname", desc: "Connect to a remote server via SSH.", platform: "Terminal" },
    { title: "Copy Files via SCP", code: "scp localfile user@host:/remote/path", desc: "Securely copy files to a remote server.", platform: "Terminal" },
    { title: "Check System Load", code: "top", desc: "Display real-time system process statistics.", platform: "Terminal" },
    { title: "View Listening Ports", code: "netstat -tlnp", desc: "Show all listening TCP ports.", platform: "Terminal" },
    { title: "Check DNS Resolution", code: "nslookup example.com", desc: "Query DNS records for a domain.", platform: "Terminal" },
    { title: "Trace Route to Host", code: "traceroute example.com", desc: "Show network path to a destination.", platform: "Terminal" },
    { title: "Yarn Install", code: "yarn install", desc: "Install all dependencies from yarn.lock.", platform: "yarn" },
    { title: "Yarn Add Package", code: "yarn add <package-name>", desc: "Add a package to dependencies.", platform: "yarn" },
    { title: "Pnpm Install", code: "pnpm install", desc: "Install dependencies with pnpm.", platform: "pnpm" },
    { title: "Docker Compose Up", code: "docker-compose up -d", desc: "Start all services defined in compose file.", platform: "Docker Compose" },
    { title: "Nginx Test Config", code: "nginx -t", desc: "Test Nginx configuration for syntax errors.", platform: "Nginx" },
    { title: "Systemd Status", code: "systemctl status <service>", desc: "Check the status of a systemd service.", platform: "Linux" },
  ],

  // ================= DATABASE COMMANDS (26) =================
  "database": [
    { title: "List All Databases", code: "SHOW DATABASES;", desc: "Show all databases in MySQL/MariaDB.", platform: "MySQL" },
    { title: "Select Database", code: "USE database_name;", desc: "Switch to a specific database.", platform: "MySQL" },
    { title: "Show All Tables", code: "SHOW TABLES;", desc: "List all tables in the current database.", platform: "MySQL" },
    { title: "Describe Table Structure", code: "DESCRIBE table_name;", desc: "Show columns and types in a table.", platform: "MySQL" },
    { title: "Select All Rows", code: "SELECT * FROM table_name;", desc: "Retrieve all rows from a table.", platform: "SQL" },
    { title: "Select with Condition", code: "SELECT * FROM table_name WHERE condition;", desc: "Filter rows with a WHERE clause.", platform: "SQL" },
    { title: "Insert Record", code: "INSERT INTO table_name (col1, col2) VALUES (val1, val2);", desc: "Add a new row to a table.", platform: "SQL" },
    { title: "Update Records", code: "UPDATE table_name SET col1 = val1 WHERE condition;", desc: "Modify existing rows in a table.", platform: "SQL" },
    { title: "Delete Records", code: "DELETE FROM table_name WHERE condition;", desc: "Remove rows matching a condition.", platform: "SQL" },
    { title: "Create Table", code: "CREATE TABLE table_name (id INT PRIMARY KEY, name VARCHAR(100));", desc: "Create a new database table.", platform: "SQL" },
    { title: "Drop Table", code: "DROP TABLE table_name;", desc: "Delete a table and all its data.", platform: "SQL" },
    { title: "Add Column", code: "ALTER TABLE table_name ADD COLUMN new_col VARCHAR(50);", desc: "Add a new column to existing table.", platform: "SQL" },
    { title: "Count Records", code: "SELECT COUNT(*) FROM table_name;", desc: "Count total rows in a table.", platform: "SQL" },
    { title: "Group and Count", code: "SELECT category, COUNT(*) FROM table_name GROUP BY category;", desc: "Aggregate records by category.", platform: "SQL" },
    { title: "Join Two Tables", code: "SELECT * FROM table_a JOIN table_b ON table_a.id = table_b.a_id;", desc: "Combine rows from two tables.", platform: "SQL" },
    { title: "MongoDB Find Documents", code: "db.collection.find()", desc: "Retrieve all documents from a collection.", platform: "MongoDB" },
    { title: "MongoDB Insert Document", code: "db.collection.insertOne({name: \"test\"})", desc: "Add a single document to a collection.", platform: "MongoDB" },
    { title: "MongoDB Update Document", code: "db.collection.updateOne({_id: 1}, {$set: {name: \"new\"}})", desc: "Update a single document.", platform: "MongoDB" },
    { title: "MongoDB Delete Document", code: "db.collection.deleteOne({_id: 1})", desc: "Remove a document from collection.", platform: "MongoDB" },
    { title: "Redis Set Key", code: "SET key_name value", desc: "Store a string value in Redis.", platform: "Redis" },
    { title: "Redis Get Key", code: "GET key_name", desc: "Retrieve a value from Redis by key.", platform: "Redis" },
    { title: "Redis Delete Key", code: "DEL key_name", desc: "Remove a key from Redis.", platform: "Redis" },
    { title: "PostgreSQL List Tables", code: "\\dt", desc: "List all tables in PostgreSQL psql shell.", platform: "PostgreSQL" },
    { title: "PostgreSQL Connect", code: "\\c database_name", desc: "Connect to a specific database in psql.", platform: "PostgreSQL" },
    { title: "MySQL Create User", code: "CREATE USER 'user'@'localhost' IDENTIFIED BY 'password';", desc: "Create a new MySQL user account.", platform: "MySQL" },
    { title: "MySQL Grant Privileges", code: "GRANT ALL PRIVILEGES ON db.* TO 'user'@'localhost';", desc: "Give a user access to a database.", platform: "MySQL" },
  ],

  // ================= DOCKER & CONTAINERS (26) =================
  "docker": [
    { title: "Check Docker Version", code: "docker --version", desc: "Show the installed Docker version.", platform: "Docker" },
    { title: "List Running Containers", code: "docker ps", desc: "Show currently running containers.", platform: "Docker" },
    { title: "List All Containers", code: "docker ps -a", desc: "Show all containers including stopped ones.", platform: "Docker" },
    { title: "List Docker Images", code: "docker images", desc: "Show all locally stored Docker images.", platform: "Docker" },
    { title: "Run Container", code: "docker run -it --rm <image-name>", desc: "Run a container interactively and remove after exit.", platform: "Docker" },
    { title: "Run Container in Background", code: "docker run -d <image-name>", desc: "Run a container as a background daemon.", platform: "Docker" },
    { title: "Stop Container", code: "docker stop <container_id>", desc: "Gracefully stop a running container.", platform: "Docker" },
    { title: "Kill Container", code: "docker kill <container_id>", desc: "Force-stop a container immediately.", platform: "Docker" },
    { title: "Remove Container", code: "docker rm <container_id>", desc: "Delete a stopped container.", platform: "Docker" },
    { title: "Remove Image", code: "docker rmi <image_id>", desc: "Delete a Docker image.", platform: "Docker" },
    { title: "Build Image", code: "docker build -t my-app:1.0 .", desc: "Build a Docker image from a Dockerfile.", platform: "Docker" },
    { title: "Pull Image", code: "docker pull <image-name>", desc: "Download an image from a registry.", platform: "Docker" },
    { title: "Push Image", code: "docker push <image-name>", desc: "Upload an image to a registry.", platform: "Docker" },
    { title: "View Container Logs", code: "docker logs <container_id>", desc: "Show the output logs of a container.", platform: "Docker" },
    { title: "Follow Container Logs", code: "docker logs -f <container_id>", desc: "Stream container logs in real-time.", platform: "Docker" },
    { title: "Execute Command in Container", code: "docker exec -it <container_id> bash", desc: "Run a command inside a running container.", platform: "Docker" },
    { title: "Inspect Container", code: "docker inspect <container_id>", desc: "Show detailed container configuration.", platform: "Docker" },
    { title: "Docker Compose Up", code: "docker-compose up -d", desc: "Start all services defined in compose file.", platform: "Docker Compose" },
    { title: "Docker Compose Down", code: "docker-compose down", desc: "Stop and remove all compose services.", platform: "Docker Compose" },
    { title: "List Docker Networks", code: "docker network ls", desc: "Show all Docker networks.", platform: "Docker" },
    { title: "List Docker Volumes", code: "docker volume ls", desc: "Show all Docker volumes.", platform: "Docker" },
    { title: "Prune Unused Resources", code: "docker system prune -a", desc: "Remove all unused containers, images, networks.", platform: "Docker" },
    { title: "Run Container with Port Mapping", code: "docker run -p 8080:80 <image-name>", desc: "Map host port 8080 to container port 80.", platform: "Docker" },
    { title: "Run Container with Volume", code: "docker run -v /host/path:/container/path <image-name>", desc: "Mount a host directory into a container.", platform: "Docker" },
    { title: "Name a Container", code: "docker run --name my-container <image-name>", desc: "Assign a custom name to a container.", platform: "Docker" },
    { title: "Set Environment Variable", code: "docker run -e VAR=value <image-name>", desc: "Pass environment variables to a container.", platform: "Docker" },
  ],

  // ================= KUBERNETES (26) =================
  "kubernetes": [
    { title: "Check kubectl Version", code: "kubectl version --client", desc: "Show the kubectl client version.", platform: "kubectl" },
    { title: "Get All Pods", code: "kubectl get pods", desc: "List all pods in the current namespace.", platform: "kubectl" },
    { title: "Get Pods in All Namespaces", code: "kubectl get pods --all-namespaces", desc: "List pods across every namespace.", platform: "kubectl" },
    { title: "Get Deployments", code: "kubectl get deployments", desc: "List all deployments.", platform: "kubectl" },
    { title: "Get Services", code: "kubectl get services", desc: "List all services in the cluster.", platform: "kubectl" },
    { title: "Get Nodes", code: "kubectl get nodes", desc: "Show all cluster nodes.", platform: "kubectl" },
    { title: "Get Namespaces", code: "kubectl get namespaces", desc: "List all namespaces.", platform: "kubectl" },
    { title: "Apply Configuration", code: "kubectl apply -f manifest.yaml", desc: "Create or update resources from a YAML file.", platform: "kubectl" },
    { title: "Delete Resource", code: "kubectl delete -f manifest.yaml", desc: "Remove resources defined in a YAML file.", platform: "kubectl" },
    { title: "Delete Pod by Name", code: "kubectl delete pod <pod-name>", desc: "Delete a specific pod.", platform: "kubectl" },
    { title: "View Pod Logs", code: "kubectl logs <pod-name>", desc: "Show logs from a pod.", platform: "kubectl" },
    { title: "Follow Pod Logs", code: "kubectl logs -f <pod-name>", desc: "Stream pod logs in real-time.", platform: "kubectl" },
    { title: "Exec into Pod", code: "kubectl exec -it <pod-name> -- bash", desc: "Open a shell inside a running pod.", platform: "kubectl" },
    { title: "Describe Resource", code: "kubectl describe pod <pod-name>", desc: "Show detailed information about a resource.", platform: "kubectl" },
    { title: "Scale Deployment", code: "kubectl scale deployment <name> --replicas=3", desc: "Change the number of pod replicas.", platform: "kubectl" },
    { title: "Rollout Status", code: "kubectl rollout status deployment/<name>", desc: "Check the status of a deployment rollout.", platform: "kubectl" },
    { title: "Rollout Undo", code: "kubectl rollout undo deployment/<name>", desc: "Revert a deployment to previous version.", platform: "kubectl" },
    { title: "Create Namespace", code: "kubectl create namespace <name>", desc: "Create a new namespace.", platform: "kubectl" },
    { title: "Set Current Namespace", code: "kubectl config set-context --current --namespace=<name>", desc: "Change the default namespace.", platform: "kubectl" },
    { title: "Get ConfigMaps", code: "kubectl get configmaps", desc: "List all ConfigMaps.", platform: "kubectl" },
    { title: "Get Secrets", code: "kubectl get secrets", desc: "List all Secrets.", platform: "kubectl" },
    { title: "Port Forward to Pod", code: "kubectl port-forward pod/<name> 8080:80", desc: "Forward a local port to a pod port.", platform: "kubectl" },
    { title: "Run Debug Pod", code: "kubectl run debug --image=busybox -i --tty --rm", desc: "Start a temporary debug pod.", platform: "kubectl" },
    { title: "Expose Deployment", code: "kubectl expose deployment <name> --port=80 --type=LoadBalancer", desc: "Create a service for a deployment.", platform: "kubectl" },
    { title: "Get Events", code: "kubectl get events --sort-by=.lastTimestamp", desc: "Show cluster events sorted by time.", platform: "kubectl" },
    { title: "Top Pods", code: "kubectl top pods", desc: "Show CPU and memory usage for pods.", platform: "kubectl" },
  ],

  // ================= AWS CLOUD CLI (26) =================
  "aws": [
    { title: "Check AWS Version", code: "aws --version", desc: "Show the AWS CLI version.", platform: "AWS CLI" },
    { title: "List S3 Buckets", code: "aws s3 ls", desc: "Show all S3 buckets in the account.", platform: "AWS CLI" },
    { title: "Upload File to S3", code: "aws s3 cp file.txt s3://bucket-name/", desc: "Upload a file to an S3 bucket.", platform: "AWS CLI" },
    { title: "Download File from S3", code: "aws s3 cp s3://bucket-name/file.txt .", desc: "Download a file from S3.", platform: "AWS CLI" },
    { title: "List EC2 Instances", code: "aws ec2 describe-instances", desc: "Show all EC2 instances.", platform: "AWS CLI" },
    { title: "Start EC2 Instance", code: "aws ec2 start-instances --instance-ids i-1234567890abcdef0", desc: "Start a stopped EC2 instance.", platform: "AWS CLI" },
    { title: "Stop EC2 Instance", code: "aws ec2 stop-instances --instance-ids i-1234567890abcdef0", desc: "Stop a running EC2 instance.", platform: "AWS CLI" },
    { title: "List Lambda Functions", code: "aws lambda list-functions", desc: "Show all Lambda functions.", platform: "AWS CLI" },
    { title: "Invoke Lambda", code: "aws lambda invoke --function-name my-function output.txt", desc: "Invoke a Lambda function.", platform: "AWS CLI" },
    { title: "List IAM Users", code: "aws iam list-users", desc: "Show all IAM users.", platform: "AWS CLI" },
    { title: "Create IAM User", code: "aws iam create-user --user-name new-user", desc: "Create a new IAM user.", platform: "AWS CLI" },
    { title: "List CloudWatch Log Groups", code: "aws logs describe-log-groups", desc: "Show all CloudWatch log groups.", platform: "AWS CLI" },
    { title: "Describe VPCs", code: "aws ec2 describe-vpcs", desc: "Show all VPCs in the region.", platform: "AWS CLI" },
    { title: "Describe Subnets", code: "aws ec2 describe-subnets", desc: "Show all subnets.", platform: "AWS CLI" },
    { title: "Describe Security Groups", code: "aws ec2 describe-security-groups", desc: "Show all security groups.", platform: "AWS CLI" },
    { title: "Create S3 Bucket", code: "aws s3 mb s3://my-new-bucket", desc: "Create a new S3 bucket.", platform: "AWS CLI" },
    { title: "Delete S3 Bucket", code: "aws s3 rb s3://bucket-name --force", desc: "Delete an S3 bucket and contents.", platform: "AWS CLI" },
    { title: "Sync Folder to S3", code: "aws s3 sync ./folder s3://bucket-name/", desc: "Sync a local folder to S3.", platform: "AWS CLI" },
    { title: "Get Instance Status", code: "aws ec2 describe-instance-status", desc: "Show status checks for instances.", platform: "AWS CLI" },
    { title: "Create Key Pair", code: "aws ec2 create-key-pair --key-name my-key", desc: "Generate an EC2 key pair.", platform: "AWS CLI" },
    { title: "List Route53 Hosted Zones", code: "aws route53 list-hosted-zones", desc: "Show all Route53 DNS zones.", platform: "AWS CLI" },
    { title: "Get Caller Identity", code: "aws sts get-caller-identity", desc: "Show the AWS account and user making the call.", platform: "AWS CLI" },
    { title: "Configure AWS Profile", code: "aws configure --profile my-profile", desc: "Set up AWS credentials for a profile.", platform: "AWS CLI" },
    { title: "List Auto Scaling Groups", code: "aws autoscaling describe-auto-scaling-groups", desc: "Show all ASG groups.", platform: "AWS CLI" },
    { title: "Describe Load Balancers", code: "aws elbv2 describe-load-balancers", desc: "Show all ALB/NLB load balancers.", platform: "AWS CLI" },
  ],

  // ================= CYBERSECURITY (26) =================
  "cybersecurity": [
    { title: "Nmap Quick Scan", code: "nmap -sV <target>", desc: "Scan a target for open ports and service versions.", platform: "nmap" },
    { title: "Nmap Stealth Scan", code: "nmap -sS <target>", desc: "Perform a TCP SYN stealth scan.", platform: "nmap" },
    { title: "Nmap Full Port Scan", code: "nmap -p- <target>", desc: "Scan all 65535 ports on a target.", platform: "nmap" },
    { title: "Nmap OS Detection", code: "nmap -O <target>", desc: "Attempt to detect the target operating system.", platform: "nmap" },
    { title: "Nmap Script Scan", code: "nmap -sC <target>", desc: "Run default Nmap scripts against a target.", platform: "nmap" },
    { title: "OpenSSL Check Certificate", code: "openssl s_client -connect example.com:443", desc: "Inspect a website's SSL/TLS certificate.", platform: "openssl" },
    { title: "OpenSSL Generate Key", code: "openssl genrsa -out private.key 2048", desc: "Generate a 2048-bit RSA private key.", platform: "openssl" },
    { title: "OpenSSL Create CSR", code: "openssl req -new -key private.key -out request.csr", desc: "Create a certificate signing request.", platform: "openssl" },
    { title: "Netstat Show Connections", code: "netstat -an", desc: "Show all active network connections.", platform: "netstat" },
    { title: "Netstat Listening Ports", code: "netstat -tlnp", desc: "Show all listening TCP ports with PIDs.", platform: "netstat" },
    { title: "Tcpdump Capture Packets", code: "tcpdump -i eth0 -w capture.pcap", desc: "Capture network traffic to a pcap file.", platform: "tcpdump" },
    { title: "Tcpdump Filter by Port", code: "tcpdump -i eth0 port 80", desc: "Capture only HTTP traffic on port 80.", platform: "tcpdump" },
    { title: "Hashcat Crack MD5", code: "hashcat -m 0 -a 0 hash.txt wordlist.txt", desc: "Crack MD5 hashes with a wordlist.", platform: "hashcat" },
    { title: "John the Ripper Crack", code: "john --wordlist=wordlist.txt hash.txt", desc: "Crack password hashes with John the Ripper.", platform: "john" },
    { title: "Check Open Ports with ss", code: "ss -tulpn", desc: "Show listening sockets and their processes.", platform: "ss" },
    { title: "Ping Sweep Network", code: "nmap -sn 192.168.1.0/24", desc: "Discover live hosts on a network subnet.", platform: "nmap" },
    { title: "Nmap Service Detection", code: "nmap -sV -p 22,80,443 <target>", desc: "Detect service versions on specific ports.", platform: "nmap" },
    { title: "Nmap Aggressive Scan", code: "nmap -A <target>", desc: "Enable OS detection, version detection, and scripting.", platform: "nmap" },
    { title: "OpenSSL Verify Certificate", code: "openssl verify -CAfile ca.crt certificate.crt", desc: "Verify a certificate against a CA.", platform: "openssl" },
    { title: "OpenSSL Convert Certificate", code: "openssl x509 -in cert.crt -out cert.pem -outform PEM", desc: "Convert a certificate to PEM format.", platform: "openssl" },
    { title: "Check SSL Expiry Date", code: "openssl x509 -enddate -noout -in certificate.crt", desc: "Show when an SSL certificate expires.", platform: "openssl" },
    { title: "Nmap UDP Scan", code: "nmap -sU <target>", desc: "Scan for open UDP ports.", platform: "nmap" },
    { title: "Nmap Output to File", code: "nmap -oN scan_results.txt <target>", desc: "Save Nmap scan results to a file.", platform: "nmap" },
    { title: "Whois Lookup", code: "whois example.com", desc: "Look up domain registration information.", platform: "whois" },
    { title: "DNS Enumeration", code: "dig example.com ANY", desc: "Query all DNS records for a domain.", platform: "dig" },
    { title: "Reverse DNS Lookup", code: "dig -x 8.8.8.8", desc: "Perform a reverse DNS lookup on an IP.", platform: "dig" },
  ],

  // ================= AI VIDEO GENERATION (26) =================
  "ai-video": [
    { title: "Cinematic Drone Shot", code: "cinematic drone shot flying over snowy mountains, golden hour lighting, 8k, photorealistic, smooth camera movement, highly detailed --ar 16:9", desc: "Aerial landscape video prompt.", platform: "Runway Gen-2, Luma Dream Machine, Kling" },
    { title: "Cyberpunk Street Scene", code: "cyberpunk rainy street at night, neon signs reflecting on wet pavement, people with umbrellas, volumetric fog, cinematic lighting, 4k --ar 16:9", desc: "Urban sci-fi video scene.", platform: "Runway, Pika, Luma" },
    { title: "Anime Action Scene", code: "anime style action scene, samurai sword fight, dynamic camera angles, speed lines, vibrant colors, studio ghibli meets ufotable, 8k --ar 16:9", desc: "Animated action sequence.", platform: "Pika, Runway Gen-2, AnimeDiff" },
    { title: "Product Commercial", code: "professional product commercial for a perfume bottle, liquid splashing around it, studio lighting, slow motion, macro lens, 8k --ar 16:9", desc: "High-end product video.", platform: "Runway, Luma, Kling" },
    { title: "Nature Time-Lapse", code: "time-lapse of clouds moving over a canyon, sunset to night, stars appearing, milky way, 8k, photorealistic --ar 16:9", desc: "Nature time-lapse video.", platform: "Runway Gen-2, Luma" },
    { title: "Cybernetic Transformation", code: "cybernetic transformation sequence, human turning into robot, mechanical parts emerging, glowing circuits, sci-fi, 8k --ar 9:16", desc: "Sci-fi transformation video.", platform: "Runway Gen-3, Pika" },
    { title: "Historical Reenactment", code: "medieval knight walking through a castle courtyard, realistic armor, natural lighting, cinematic, 4k --ar 16:9", desc: "Historical period video scene.", platform: "Luma, Runway, Kling" },
    { title: "Underwater Exploration", code: "underwater camera moving through a coral reef, colorful fish, sun rays, bubbles, macro, 8k --ar 16:9", desc: "Underwater nature video.", platform: "Runway, Luma Dream Machine" },
    { title: "Sci-Fi Spaceship", code: "futuristic spaceship flying through a nebula, engine glow, stars, cinematic space scene, 8k --ar 16:9", desc: "Space exploration video.", platform: "Pika, Runway Gen-2" },
    { title: "Zombie Apocalypse", code: "abandoned city street, overgrown with vines, zombie wandering, fog, post-apocalyptic, cinematic lighting, 4k --ar 16:9", desc: "Horror video scene.", platform: "Runway Gen-3, Pika" },
    { title: "Cooking Tutorial", code: "chef chopping vegetables, close-up, professional kitchen, bright lighting, 4k, food commercial style --ar 16:9", desc: "Cooking video content.", platform: "Luma, Runway" },
    { title: "Fashion Show Runway", code: "model walking on fashion runway, strobe lights, audience, high fashion outfit, 8k, cinematic --ar 16:9", desc: "Fashion industry video.", platform: "Runway, Kling" },
    { title: "Time Travel Portal", code: "swirling time travel portal, electric energy, ancient ruins, sci-fi magic, 8k, highly detailed --ar 9:16", desc: "Fantasy portal video.", platform: "Runway Gen-3, Pika" },
    { title: "Car Chase Scene", code: "sports car drifting through city streets, tire smoke, night time, action camera, 4k --ar 16:9", desc: "Action car video.", platform: "Runway, Luma" },
    { title: "Medieval Battle", code: "medieval army charging into battle, swords clashing, dust, epic scale, cinematic, 8k --ar 16:9", desc: "Epic battle scene.", platform: "Runway Gen-3, Kling" },
    { title: "Cybernetic City", code: "futuristic city with flying cars, holographic advertisements, rain, cyberpunk, 8k --ar 16:9", desc: "Sci-fi city video.", platform: "Pika, Runway" },
    { title: "Baby Animal", code: "cute baby panda eating bamboo, close-up, soft lighting, 4k, adorable, photorealistic --ar 16:9", desc: "Cute animal video.", platform: "Luma, Runway" },
    { title: "Volcano Eruption", code: "volcano erupting, lava flowing, smoke, ash, dramatic lighting, 8k --ar 16:9", desc: "Natural disaster video.", platform: "Runway, Kling" },
    { title: "Neon Dance Club", code: "neon dance club, strobe lights, people dancing, synthwave aesthetic, 4k --ar 16:9", desc: "Nightlife video scene.", platform: "Pika, Runway" },
    { title: "Ancient Egypt", code: "ancient egyptian pyramid construction, workers moving stone blocks, desert, historical, 4k --ar 16:9", desc: "Historical construction video.", platform: "Luma, Runway" },
    { title: "Underwater City", code: "futuristic underwater city, glass domes, fish swimming outside, sci-fi, 8k --ar 16:9", desc: "Underwater civilization video.", platform: "Runway Gen-3, Luma" },
    { title: "Steampunk Invention", code: "steampunk inventor working on a machine, brass gears, steam, workshop, 4k --ar 16:9", desc: "Victorian sci-fi video.", platform: "Runway, Pika" },
    { title: "Ghost in House", code: "haunted house, ghost floating down hallway, fog, horror, cinematic lighting, 4k --ar 16:9", desc: "Horror video scene.", platform: "Runway Gen-3, Pika" },
    { title: "Martial Arts", code: "martial arts fight in a dojo, slow motion, dynamic camera, 4k, action --ar 16:9", desc: "Action fight video.", platform: "Runway, Kling" },
    { title: "Space Station Interior", code: "futuristic space station interior, glowing panels, astronauts working, sci-fi, 8k --ar 16:9", desc: "Space interior video.", platform: "Luma, Runway" },
  ],

  // ================= AI AUDIO & MUSIC (26) =================
  "ai-audio": [
    { title: "Lo-Fi Beat", code: "lo-fi hip hop beat, chill, jazzy chords, vinyl crackle, relaxed tempo 85 BPM, instrumental", desc: "Chill study music generation.", platform: "Suno, Udio, AIVA" },
    { title: "Epic Orchestral", code: "epic orchestral soundtrack, full orchestra, dramatic strings, percussion, cinematic, 120 BPM", desc: "Movie-style epic music.", platform: "Suno, Udio, AIVA" },
    { title: "Cyberpunk Synthwave", code: "cyberpunk synthwave, 80s retro, neon, pulsing bass, arpeggiated synths, 128 BPM, instrumental", desc: "Retro-futuristic electronic music.", platform: "Suno, Udio" },
    { title: "Podcast Intro", code: "professional podcast intro music, upbeat, corporate, clean, 30 seconds, instrumental", desc: "Podcast theme music.", platform: "ElevenLabs, Suno, Udio" },
    { title: "AI Voiceover", code: "Convert this text to speech: [TEXT]. Voice: professional, calm, American accent.", desc: "Generate AI voice narration.", platform: "ElevenLabs, PlayHT, Murf" },
    { title: "Cloned Voice", code: "Upload a voice sample and generate speech in that voice: [TEXT]", desc: "Voice cloning for narration.", platform: "ElevenLabs, PlayHT" },
    { title: "Ambient Soundscape", code: "ambient rain and thunder soundscape, relaxing, 10 minutes, nature sounds", desc: "Relaxing ambient audio.", platform: "AIVA, Suno" },
    { title: "EDM Drop", code: "EDM festival drop, heavy bass, build-up, energetic, 128 BPM, electronic", desc: "Dance music drop.", platform: "Suno, Udio" },
    { title: "Jazz Piano", code: "smooth jazz piano, improvisation, coffee shop atmosphere, relaxed, instrumental", desc: "Jazz background music.", platform: "AIVA, Suno" },
    { title: "Video Game Music", code: "8-bit chiptune video game music, retro, upbeat, loopable, instrumental", desc: "Retro game soundtrack.", platform: "Suno, Udio" },
    { title: "Meditation Music", code: "meditation music, singing bowls, nature sounds, peaceful, 432 Hz, instrumental", desc: "Mindfulness audio.", platform: "AIVA, Suno" },
    { title: "Rap Beat", code: "hard hip hop beat, 808 bass, hi-hats, aggressive, 90 BPM, instrumental", desc: "Rap instrumental.", platform: "Suno, Udio" },
    { title: "AI Song with Lyrics", code: "Write a song about [TOPIC] in the style of [ARTIST]. Include verse, chorus, bridge.", desc: "Generate complete songs with lyrics.", platform: "Suno, Udio" },
    { title: "Voice Translation", code: "Translate this audio to [LANGUAGE] keeping the original voice and emotion.", desc: "Voice-to-voice translation.", platform: "ElevenLabs, HeyGen" },
    { title: "Podcast Editor", code: "Remove filler words (um, uh, ah) and awkward pauses from this podcast audio.", desc: "AI podcast editing.", platform: "Descript, Adobe Podcast" },
    { title: "Noise Removal", code: "Remove background noise from this audio recording while keeping voice clear.", desc: "Audio cleanup.", platform: "Adobe Podcast, Auphonic" },
    { title: "Text to SFX", code: "Generate sound effect: [DESCRIPTION OF SOUND]. Example: sword unsheathing, glass breaking.", desc: "AI sound effect generation.", platform: "ElevenLabs, ElevenLabs SFX" },
    { title: "Audio Transcription", code: "Transcribe this audio file to text with timestamps and speaker labels.", desc: "Speech-to-text transcription.", platform: "Whisper, Otter, Rev" },
    { title: "Music Stem Separation", code: "Separate this song into vocals, drums, bass, and other stems.", desc: "Audio source separation.", platform: "LALAL.AI, Moises, Spleeter" },
    { title: "Voice Changer", code: "Convert my voice to sound like [CHARACTER/CELEBRITY] in real-time.", desc: "Real-time voice conversion.", platform: "RVC, Voice.ai, MorphVOX" },
    { title: "Binaural Beats", code: "binaural beats for focus, 40 Hz gamma waves, instrumental, 30 minutes", desc: "Focus-enhancing audio.", platform: "AIVA, Suno" },
    { title: "Christmas Music", code: "festive christmas music, jingle bells, choir, cheerful, instrumental", desc: "Holiday music generation.", platform: "Suno, Udio" },
    { title: "Workout Music", code: "high energy workout music, fast tempo, motivational, 140 BPM, electronic", desc: "Gym workout audio.", platform: "Suno, Udio" },
    { title: "Audio Mastering", code: "Master this audio track for streaming platforms, optimize loudness and EQ.", desc: "AI audio mastering.", platform: "LANDR, eMastered" },
    { title: "Karaoke Version", code: "Remove vocals from this song to create a karaoke instrumental version.", desc: "Vocal removal.", platform: "LALAL.AI, Moises" },
    { title: "Voice to Instrument", code: "Convert this vocal melody into a violin performance.", desc: "Voice-to-instrument conversion.", platform: "RVC, Synthesizer V" },
    { title: "Audio Enhancement", code: "Enhance low-quality audio to 48kHz, reduce hiss, improve clarity.", desc: "Audio upscaling/enhancement.", platform: "Adobe Podcast, Auphonic" },
  ],

  // ================= CLI FLAGS SECTION =================
  "flags": [
    { title: "--help", code: "<command> --help", desc: "Display usage information and available options for almost any command-line tool.", platform: "Universal" },
    { title: "--version / -v", code: "<command> --version", desc: "Show the version number of the installed tool.", platform: "Universal" },
    { title: "--verbose / -v", code: "<command> --verbose", desc: "Increase output detail — shows more information about what the command is doing.", platform: "Universal" },
    { title: "--quiet / -q", code: "<command> --quiet", desc: "Suppress non-essential output — only show errors or critical messages.", platform: "Universal" },
    { title: "--force / -f", code: "<command> --force", desc: "Force an operation without asking for confirmation (use with caution — can overwrite/delete data).", platform: "rm, git, docker" },
    { title: "--recursive / -r", code: "<command> --recursive", desc: "Apply the operation to directories and their contents recursively.", platform: "cp, rm, chmod" },
    { title: "--all / -a", code: "<command> --all", desc: "Show all items including hidden ones (e.g., files starting with a dot).", platform: "ls, git" },
    { title: "--dry-run", code: "<command> --dry-run", desc: "Simulate what would happen without actually making any changes.", platform: "rsync, ansible, terraform" },
    { title: "--yes / -y", code: "<command> --yes", desc: "Automatically answer yes to all prompts — skip confirmation steps.", platform: "apt, yum, docker" },
    { title: "--output / -o", code: "<command> --output json", desc: "Specify output format (json, yaml, table, text) for structured data.", platform: "kubectl, aws, docker" },
    { title: "--namespace / -n", code: "<command> --namespace my-ns", desc: "Operate within a specific Kubernetes namespace.", platform: "kubectl" },
    { title: "--detached / -d", code: "docker run -d", desc: "Run a container in the background as a daemon.", platform: "docker" },
    { title: "--interactive / -i", code: "docker run -i", desc: "Keep STDIN open even if not attached — for interactive containers.", platform: "docker" },
    { title: "--tty / -t", code: "docker run -t", desc: "Allocate a pseudo-TTY — gives you a proper terminal interface.", platform: "docker" },
    { title: "--rm", code: "docker run --rm", desc: "Automatically remove the container when it exits.", platform: "docker" },
    { title: "--publish / -p", code: "docker run -p 8080:80", desc: "Publish a container port to the host machine.", platform: "docker" },
    { title: "--env / -e", code: "docker run -e KEY=val", desc: "Set an environment variable inside the container.", platform: "docker" },
    { title: "--volume / -v", code: "docker run -v /host:/cont", desc: "Bind-mount a host directory into the container.", platform: "docker" },
    { title: "--name", code: "docker run --name my-app", desc: "Assign a custom name to the container instead of a random one.", platform: "docker" },
    { title: "--cached", code: "git diff --cached", desc: "Show changes that are staged for the next commit.", platform: "git" },
    { title: "--amend", code: "git commit --amend", desc: "Modify the most recent commit instead of creating a new one.", platform: "git" },
    { title: "--soft", code: "git reset --soft HEAD~1", desc: "Move HEAD back but keep changes staged (not discarded).", platform: "git" },
    { title: "--hard", code: "git reset --hard HEAD~1", desc: "Move HEAD back and discard all changes (destructive).", platform: "git" },
    { title: "--all", code: "git add --all", desc: "Stage all changes including deletions and untracked files.", platform: "git" },
    { title: "--recursive", code: "chmod -R 755 folder", desc: "Apply permissions changes to all files inside a directory.", platform: "chmod" },
    { title: "--human-readable / -h", code: "df -h", desc: "Show file sizes in KB, MB, GB instead of raw bytes.", platform: "df, du, ls" },
    { title: "--reverse / -r", code: "sort -r", desc: "Reverse the order of sort results (Z to A, highest to lowest).", platform: "sort, ls" },
  ],
};

// Populate category counts
CATEGORIES.forEach((cat) => {
  cat.itemCount = (ITEMS[cat.id] || []).length;
});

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

let detailCategoryId = null;
let currentDetailQuery = "";
let showAll = false;
const ITEMS_PER_PAGE = 9; // 3 rows x 3 columns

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

function openDetail(categoryId) {
  detailCategoryId = categoryId;
  detailTitle.textContent = CATEGORIES.find((c) => c.id === categoryId).title;
  currentDetailQuery = "";
  detailSearch.value = "";
  showAll = false;
  renderDetail();
  homeView.classList.add("hidden");
  homeView.classList.remove("active");
  detailView.classList.remove("hidden");
  detailView.classList.add("active");
  window.scrollTo(0, 0);
}

function renderDetail() {
  itemGrid.innerHTML = "";
  const allItems = (ITEMS[detailCategoryId] || []).filter((item) => {
    const q = currentDetailQuery.toLowerCase();
    if (!q) return true;
    return (
      item.title.toLowerCase().includes(q) ||
      item.code.toLowerCase().includes(q) ||
      item.desc.toLowerCase().includes(q) ||
      item.platform.toLowerCase().includes(q)
    );
  });

  const visibleItems = showAll ? allItems : allItems.slice(0, ITEMS_PER_PAGE);
  const hasMore = !showAll && allItems.length > ITEMS_PER_PAGE;

  detailCount.textContent = `${allItems.length} item${allItems.length !== 1 ? "s" : ""}`;

  if (allItems.length === 0) {
    itemGrid.innerHTML = `<div class="empty">No items match your search.</div>`;
    return;
  }

  visibleItems.forEach((item) => {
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

  if (hasMore) {
    const showMoreBtn = document.createElement("button");
    showMoreBtn.className = "btn brutal show-more-btn";
    showMoreBtn.textContent = "Show more";
    showMoreBtn.style.gridColumn = "1 / -1";
    showMoreBtn.style.justifySelf = "center";
    showMoreBtn.style.maxWidth = "200px";
    showMoreBtn.addEventListener("click", () => {
      showAll = true;
      renderDetail();
    });
    itemGrid.appendChild(showMoreBtn);
  }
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
  showAll = false;
  renderDetail();
});

itemGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".copy-btn");
  if (btn) {
    copyToClipboard(btn.dataset.code);
  }
});

themeToggle.addEventListener("click", () => {
  const isLight = document.documentElement.classList.toggle("light");
  themeToggle.textContent = isLight ? "☀️" : "🌙";
});

document.getElementById("year").textContent = new Date().getFullYear();

// Init
renderHome();
