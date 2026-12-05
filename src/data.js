// ✏️ EDIT THIS FILE to update your portfolio. Anything in [square brackets] or "YOUR-..." is a placeholder.
export const profile = {
  name: "Nivetha S",
  brand: "Learn. Build. Create. Grow.",
  portrait: "/portrait.png", // put your photo in /public with this name (jpg, png or webp)
  headline: "Final-year IT student building full-stack web applications",
  intro:
    "B.Tech Information Technology student at Mepco Schlenk Engineering College, Sivakasi. I enjoy turning ideas into working websites and solving problems with code.",
  email: "nivetha04.nivi@gmail.com", // [placeholder]
  links: {
    github: "https://github.com/Nivetha81", // [placeholder]
    linkedin: "https://www.linkedin.com/in/nivetha-s-b97451307/", // [placeholder]
    whatsapp: "https://wa.me/91XXXXXXXXXX", // [placeholder] country code + number
    instagram: "https://instagram.com/pixora.studio11.11/", // [placeholder]
        pinterest: "https://www.pinterest.com/pixora_studio11_11/?actingBusinessId=907897743538862236", // [placeholder]
    resume: "/Nivetha_Resume.pdf", // put your PDF in /public with this name
  },
};

export const about = [
  "I'm a passionate IT student interested in programming, web development, creative design and complex problem solving.",
  "I like learning new technologies, building websites, exploring ideas and turning concepts into practical projects.",
];
export const facts = [
  ["Education", "B.Tech Information Technology"],
  ["College", "Mepco Schlenk Engineering College, Sivakasi"],
  ["Graduation", "Expected 2027"],
  ["Interests", "Software, Full Stack & Web Development"],
];

export const journey = [
  {
    phase: "Past",
    title: "Where it started",
    items: [
      "Started my engineering journey in Information Technology",
      "Developed an interest in programming and technology",
      "Explored Java, SQL, web development, databases and data analytics",
      "Took part in college activities and competitions",
    ],
  },
  {
    phase: "Present",
    title: "Who I am today",
    items: [
      "Final-year B.Tech IT student",
      "Building web projects with React, Node.js and databases",
      "Working on my final-year project, PMPD",
      "Growing a creative brand, Pixora Studio",
    ],
  },
  {
    phase: "Future",
    title: "Where I'm heading",
    items: [
      "Become a skilled professional software developer",
      "Build real-world web applications",
      "Work with innovative technologies",
      "Build independent digital products",
    ],
  },
];

export const skills = [
  { icon: "code", title: "Programming Languages", items: ["Java", "JavaScript", "SQL"] },
  { icon: "layout", title: "Frontend Development", items: ["HTML5", "CSS3", "JavaScript", "React.js"] },
  { icon: "server", title: "Backend Development", items: ["Node.js", "Express.js"] },
  { icon: "db", title: "Databases", items: ["MySQL", "MongoDB"] },
  { icon: "chart", title: "Data & Productivity Tools", items: ["Microsoft Excel", "Power BI"] },
  { icon: "palette", title: "Design & Other Skills", items: ["Canva", "Data Entry", "Social Media Management"] },
];

const TBD = "[Add technologies]";
export const projects = [
  {
    title: "PMPD – Memory Priority Scheduling for Cloud Data Centers",
    category: "Final-Year Project · Cloud Computing / Machine Learning",
    theme: "cloud",
    icon: "cloud",
    description:
      "Memory priority-based scheduling algorithm for cloud data centers, using a machine learning dynamic clustering algorithm.",
    tech: ["CloudSim", "Machine Learning", "OpenStack"],
    features: [
      "Cloud resource allocation and VM placement",
      "Memory priority-based scheduling",
      "Machine learning-based dynamic clustering",
      "Performance comparison with other scheduling algorithms",
    ],
    status: "Completed",
    github: "", demo: "",
  },
  {
    title: "Student Mental Health Management System",
    category: "Web Development · Student Wellness",
    theme: "calm",
    icon: "heart",
    description:
      "A web-based system that supports student mental well-being by managing mental health-related information and wellness support services.",
        tech: ["React.js", "Node.js", "Machine Learning", "Mobile Application"],
    features: [
      "Platform for students to access mental wellness resources",
      "Organizes student mental health-related information",
      "Supports communication between students and authorized support personnel",
      "User-friendly, accessible interface",
    ],
    image: "/mentalhealth.png",
    status: "Completed",
    github: "", demo: "",
  },
  {
    title: "E-Waste Collection and Management System",
    category: "Web Development · Environmental Sustainability",
    theme: "eco",
    icon: "leaf",
    description:
      "A web-based platform that improves electronic waste collection and management by connecting users with an organized disposal and collection process.",
        tech: ["React.js", "Node.js"],
    features: [
      "Users can submit e-waste collection requests",
      "Organizes electronic waste collection information",
      "Supports proper disposal and recycling awareness",
      "Encourages responsible e-waste management",
    ],
    image: "/ewaste.png",
    status: "Completed",
    github: "", demo: "",
  },
  {
    title: "Extension Board Monitoring (Embedded Systems)",
    category: "Mini Project · Embedded Systems",
    theme: "embedded",
    icon: "cpu",
    description:
      "Embedded systems mini-project monitoring the temperature and current of an extension board using Arduino and sensors.",
    tech: ["Arduino", "Sensors",],
    features: ["Temperature monitoring", "Current monitoring", "[Add more details]"],
    status: "Completed",
    github: "", demo: "",
  },
];

export const achievements = [
    { icon: "award", title: "NPTEL – Practical Cyber Security Practitioner", note: "Scored 98%" },
  { icon: "award", title: "NPTEL – Internet of Things", note: "Scored 83%" },
  { icon: "award", title: "NPTEL – Data Analytics with Python", note: "Scored 75%" },
  { icon: "award", title: "Infosys Java Foundation", note: "Learning program" },
  { icon: "award", title: "Infosys Agile Scrum", note: "Learning program" },
  { icon: "mic", title: "AI Conclave 2025", note: "Attended" },
    { icon: "award", title: "Infosys virtual Internship 6.0", note: "Completed" },
];

export const creative = {
  title: "Pixora Studio",
  text: "Outside code, I create. Pixora Studio is my growing creative brand for AI-generated artwork, devotional art, aesthetic visuals and cinematic digital creations.",
  tags: ["AI Art", "Devotional Art", "Aesthetic Visuals", "Cinematic Creations"],
};

export const goals = [
  "Become a skilled professional software developer",
  "Build real-world web applications",
  "Improve my full-stack development skills",
  "Work with innovative technologies",
  "Build independent digital products and businesses",
  "Grow my creative brand",
  "Become financially independent",
  "Keep learning and creating meaningful solutions",
];
