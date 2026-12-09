export const profile = {
  name: "Nishant Kumar",
  role: "Senior Member of Technical Staff",
  company: "Siemens EDA",
  email: "nishantkumar19041@gmail.com",
  phone: "+91 70333 02909",
  phoneHref: "tel:+917033302909",
  location: "Noida, India",
  github: "https://github.com/NkOffiCiAL07",
  linkedin: "https://www.linkedin.com/in/nkofficial07/",
  leetcode: "https://leetcode.com/u/NkOffiCiAL07/",
  resume: "Nishant_Kumar_Resume.pdf",
};

export const stats = [
  { value: "6.5 h → 30 min", label: "graybox decompile time in Tessent DFT" },
  { value: "20%", label: "less manual RTL-view checking, via Python and TCL scripts" },
  { value: "10,000+", label: "insurance-agent records segmented with K-Means on PySpark" },
];

export const about = [
  "I'm a C++ engineer at Siemens EDA, working on the Tessent DFT tool. I own the graybox decompile, signature generation, Hierarchical Reference and Intercept flows, and I spend most of my time making large netlist and RTL workloads faster and lighter on memory.",
  "I graduated from IIT Goa in 2023 with a B.Tech in Mathematics and Computing. Before returning to EDA full time I worked as a data scientist at Turtlemint, where I fine-tuned a YOLOv8 collision detector and clustered agent data on PySpark.",
  "Outside work I build full-stack products end to end, from debugger visualizers to movie discovery and expense splitting, and I mentor students through the Siemens Mentorship Program.",
];

export const education = [
  {
    school: "Indian Institute of Technology, Goa",
    detail: "B.Tech, Mathematics and Computing Engineering · CGPA 7.54/10",
    years: "2019 – 2023",
  },
  {
    school: "Jawahar Navodaya Vidyalaya, Bangalore Urban",
    detail: "Class XII, CBSE · 92.6%",
    years: "2016 – 2018",
  },
];

export const mentoring = [
  { title: "Mentor, Siemens Mentorship Program", when: "Jul 2026 – Present" },
  { title: "Student Mentor, IIT Goa", when: "2021 – 2023" },
  { title: "Volunteer, Dakshana Foundation", when: "2020 – 2021" },
];

export const experience = [
  {
    role: "Senior Member of Technical Staff",
    hue: 172,
    company: "Siemens EDA (Tessent DFT)",
    place: "Noida, India",
    when: "Jan 2024 – Present",
    stack: ["C++17", "STL", "Python", "TCL"],
    points: [
      "Own the **graybox decompile, signature generation, Hierarchical Reference and Intercept** flows in the Tessent DFT tool.",
      "Cut graybox decompile time from **6.5 hours to 30 minutes**.",
      "Added instance information caching that made the Tessent tools run **several times faster**.",
      "Replaced linear searches with **hash-map lookups** in HDLE and reworked graph traversal, speeding up large netlists.",
      "Reduced **SOM table memory** by adjusting bucket counts dynamically on the memory inferencing project.",
      "Added Hierarchical Reference support across SOM, Netlist, HIE and Graybox.",
      "Fixed memory and correctness bugs in C++ classes and STL containers using **RAII and smart pointers**.",
      "Automated **Coverity fixes** with Copilot (Claude model) through nightly scripts.",
    ],
  },
  {
    role: "Data Scientist",
    hue: 232,
    company: "Turtlemint",
    place: "Pune, India",
    when: "Jul 2023 – Jan 2024",
    stack: ["Python", "PyTorch", "OpenCV", "PySpark"],
    points: [
      "Fine-tuned a **YOLOv8** object-detection model on dashcam footage to detect vehicle collisions.",
      "Derived a **crash-severity score** from the model output to drive insurance claim triage.",
      "Refactored data preprocessing into reusable Python modules across 5+ datasets, **cutting runtime by 15%**.",
      "Segmented **10,000+ POSP records** with K-Means on PySpark (AWS S3/EC2) for campaign targeting.",
    ],
  },
  {
    role: "Software Engineering Intern",
    hue: 205,
    company: "Siemens EDA",
    place: "Noida, India",
    when: "Jun 2022 – Dec 2022",
    stack: ["C++", "Python", "TCL", "GDB", "Linux"],
    points: [
      "Regression-tested netlist commands such as Disconnect Net, Move Connection and Broadcast, and reported issues.",
      "Debugged C++ netlist code with **GDB** and added the tricky cases to the test suite.",
      "Wrote **TCL scripts** that run the netlist tests automatically, replacing a manual check done every release.",
      "Wrote Python and TCL scripts to check RTL views across synthesis runs, **cutting manual checking time by 20%**.",
    ],
  },
];

export const projects = [
  {
    title: "Traceon",
    metric: { value: "4 languages", label: "C, C++, Python and Java, stepped through on LLDB" },
    hue: 232,
    status: ["Live", "Open source"],
    tagline: "See code execute, frame by frame.",
    summary:
      "A browser-based debugger that steps through C, C++, Python and Java programs on top of LLDB. Variables, the call graph and heap and stack memory update live as you step, and Gemini explains each step in plain English.",
    points: [
      "Step forward and back with breakpoints, a playback scrubber and an execution heatmap.",
      "An interactive flow graph built from the real execution trace.",
      "Google login and saved projects in MongoDB, auto-deployed to Railway and Vercel with GitHub Actions.",
    ],
    tags: ["LLDB", "FastAPI", "React", "Monaco", "Gemini API", "MongoDB", "Docker"],
    live: "https://frontend-gamma-vert-20.vercel.app",
    code: "https://github.com/NkOffiCiAL07/AI-Powered-C-Execution-Flow-Visualizer",
    media: {
      type: "browser",
      url: "frontend-gamma-vert-20.vercel.app",
      ratio: "1248 / 612",
      shots: [
        { src: "projects/traceon-studio.webp", label: "Studio", alt: "Traceon stepping through a recursive Fibonacci function, with source code, flow graph, memory view and output" },
        { src: "projects/traceon-landing.webp", label: "Landing page", alt: "Traceon landing page" },
      ],
    },
  },
  {
    title: "CineWise",
    metric: { value: "10,000+", label: "titles to browse, filter and pick from" },
    hue: 172,
    status: ["Live"],
    tagline: "Less scrolling. Better stories.",
    summary:
      "A movie discovery app that helps you choose by mood. Browse more than 10,000 titles with filters, get a pick for tonight with the quick-pick and roulette tools, play movie games, or start a group video call.",
    points: [
      "Daily challenges, Box Office Battle and emoji riddles for movie fans.",
      "Group video calls on LiveKit, with a waiting room, guest access and host moderation.",
      "Next.js and TypeScript on a libSQL (Turso) database, with unit and end-to-end tests.",
    ],
    tags: ["Next.js", "TypeScript", "Tailwind", "Turso", "LiveKit"],
    live: "https://cine-wise-czju.vercel.app",
    media: {
      type: "browser",
      url: "cine-wise-czju.vercel.app",
      ratio: "1100 / 687",
      shots: [
        { src: "projects/cinewise-home.webp", label: "Home", alt: "CineWise home screen with a featured film and mood picker" },
        { src: "projects/cinewise-movies.webp", label: "Browse", alt: "CineWise browse page with filters and a grid of movie posters" },
        { src: "projects/cinewise-play.webp", label: "Play", alt: "CineWise Play page with daily challenge and game modes" },
      ],
    },
  },
  {
    title: "FormPilot AI",
    metric: { value: "100% local", label: "the AI runs on your own machine through Ollama" },
    hue: 160,
    status: ["Open source", "Runs locally"],
    tagline: "Understand, suggest, review, then fill.",
    summary:
      "A Chrome extension and local API that fills job applications using an AI model running on your own computer. Your data stays on your machine, and it never invents facts.",
    points: [
      "Every field shows a confidence score and a reason. You accept, edit, reject or undo before anything is filled.",
      "Open-ended answers are drafted from your profile, and missing facts are flagged rather than made up.",
      "Personal and legal fields, such as gender or ID numbers, are never filled.",
    ],
    tags: ["Chrome MV3", "React", "TypeScript", "Node", "SQLite", "Ollama"],
    code: "https://github.com/NkOffiCiAL07/FormPilot-AI",
    media: {
      type: "browser",
      url: "FormPilot · Chrome extension",
      ratio: "1100 / 687",
      shots: [
        { src: "projects/formpilot-1.webp", label: "Review", alt: "FormPilot review panel listing each form field with its status" },
        { src: "projects/formpilot-2.webp", label: "Resume fit", alt: "FormPilot explaining how well a resume fits a job" },
        { src: "projects/formpilot-3.webp", label: "Privacy", alt: "FormPilot privacy-by-design screen" },
      ],
    },
  },
  {
    title: "SplitFree",
    metric: { value: "4 split types", label: "equal, exact, percentage and share" },
    hue: 250,
    status: ["Live as Splitr Pro", "Open source"],
    tagline: "Split expenses, not friendships.",
    summary:
      "An open-source, ad-free alternative to Splitwise for splitting expenses with friends and groups. Debts are simplified with a minimum cash-flow algorithm, so settling up takes fewer payments.",
    points: [
      "Equal, exact, percentage and share splits, plus recurring expenses.",
      "Google and email sign-in on Supabase, with six-month analytics and CSV export.",
      "An installable PWA with a responsive desktop and mobile layout.",
    ],
    tags: ["Next.js", "TypeScript", "Prisma", "Supabase", "Tailwind"],
    live: "https://www.splitr.pro",
    code: "https://github.com/NkOffiCiAL07/SplitFree",
    media: {
      type: "phones",
      shots: [
        { src: "projects/splitfree-1.webp", alt: "SplitFree dashboard showing what you owe and are owed" },
        { src: "projects/splitfree-2.webp", alt: "SplitFree add-expense form with equal, exact, percentage and share splits" },
        { src: "projects/splitfree-3.webp", alt: "SplitFree settle-up screen showing simplified debts" },
      ],
    },
  },
];

export const playground = [
  {
    title: "Pathfinding Visualizer",
    hue: 205,
    text: "A*, Dijkstra, BFS and DFS animated on a draggable grid. Draw walls, move the nodes, and watch it search.",
    tags: ["JavaScript", "Canvas"],
    live: "pathfinding-visualizer/index.html",
    code: "https://github.com/NkOffiCiAL07/Portfolio-Website/tree/main/public/pathfinding-visualizer",
  },
  {
    title: "Tic-Tac-Toe",
    hue: 250,
    text: "A two-player game with win detection across rows, columns and diagonals.",
    tags: ["JavaScript"],
    code: "https://github.com/NkOffiCiAL07/TIC-TAC-TOE-GAME",
  },
  {
    title: "Number Guessing Game",
    hue: 172,
    text: "A small browser game, hosted on GitHub Pages.",
    tags: ["JavaScript"],
    code: "https://github.com/NkOffiCiAL07/NumberGuessGame.github.io",
  },
  {
    title: "House Price Predictor",
    hue: 160,
    text: "A regression model that predicts house prices, with a small web front end.",
    tags: ["Python", "Scikit-Learn"],
    code: "https://github.com/NkOffiCiAL07/HousePricePredictor",
  },
];

export const skills = [
  {
    group: "C++ and systems",
    hue: 232,
    items: ["C++17", "STL", "Templates", "RAII", "Smart pointers", "Move semantics", "Multithreading", "Memory management", "Data structures and algorithms"],
  },
  {
    group: "EDA and domain",
    hue: 205,
    items: ["Tessent DFT", "RTL synthesis", "RTL parsing and elaboration", "Verilog", "VHDL", "Netlists"],
  },
  {
    group: "Languages",
    hue: 250,
    items: ["C", "Python", "TCL", "Bash", "SQL", "JavaScript", "TypeScript"],
  },
  {
    group: "Debugging and tooling",
    hue: 172,
    items: ["GDB", "LLDB", "Valgrind", "Make", "Git", "Linux", "Docker", "GitHub Actions"],
  },
  {
    group: "ML and data",
    hue: 160,
    items: ["PyTorch", "OpenCV", "Scikit-Learn", "PySpark", "AWS S3/EC2"],
  },
  {
    group: "Web",
    hue: 190,
    items: ["React", "Next.js", "FastAPI", "Node.js", "MongoDB", "Tailwind"],
  },
];

export const ticker = [
  "C++17", "STL", "RAII", "Tessent DFT", "Verilog", "VHDL", "Netlists", "Python", "TCL",
  "GDB", "LLDB", "Valgrind", "PyTorch", "PySpark", "React", "Next.js", "Docker",
];

export const rotating = ["C++ performance", "EDA tooling", "memory efficiency", "full-stack products"];
