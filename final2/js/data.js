/* ==========================================================
   SITE CONTENT: edit your details here.
   Loaded before main.js, which renders everything below.
   ========================================================== */
const CONFIG = {
  email: "Stanleynavarro1321122@gmail.com", // Used for the email links
  phone: "", // EDIT ME: e.g. "+63 912 345 6789". When empty, the two numbers below are shown.
  phoneFallback: [
    { number: "09944043262", carrier: "DITO" },
    { number: "09556827531", carrier: "TM" },
  ],
};

const SOCIALS = [
  {
    name: "Facebook",
    icon: "fa-brands fa-facebook-f",
    url: "https://www.facebook.com/navarro.navarro1321122",
    handle: "navarro.navarro1321122",
  },
  {
    name: "Gmail",
    svg: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d="M2 6.5v11A1.5 1.5 0 0 0 3.5 19H6V9.9l6 4.5 6-4.5V19h2.5a1.5 1.5 0 0 0 1.5-1.5v-11c0-1.4-1.6-2.2-2.7-1.4L12 10.2 4.7 5.1C3.6 4.3 2 5.1 2 6.5z"/></svg>',
    url: "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(CONFIG.email),
  },
  {
    name: "Instagram",
    icon: "fa-brands fa-instagram",
    url: "https://www.instagram.com/stnlycrl/?hl=en",
    handle: "@stnlycrl",
  },
];

const EDUCATION = [
  {
    level: "College",
    school: "Opol Community College",
    logo: "assets/images/schools/opol-community-college.jpg",
  },
  {
    level: "Senior High School",
    school: "PHINMA Cagayan de Oro College",
    logo: "assets/images/schools/phinma-cdo-college.jpg",
  },
  {
    level: "High School",
    school: "Bulua National High School",
    logo: "assets/images/schools/bulua-national-high-school.jpg",
  },
  {
    level: "Elementary",
    school: "Bulua Central School",
    logo: "assets/images/schools/bulua-central-school.jpg",
  },
];

const SKILLS = [
  { name: "HTML", icon: "fa-brands fa-html5", desc: "Structuring web pages with clean, meaningful markup." },
  { name: "CSS", icon: "fa-brands fa-css3-alt", desc: "Styling layouts and making pages look good on any screen." },
  { name: "JavaScript", icon: "fa-brands fa-js", desc: "Adding interactions and behavior to websites." },
  { name: "Programming", icon: "fa-solid fa-terminal", desc: "Learning logic and problem solving through code." },
  { name: "Web Development", icon: "fa-solid fa-globe", desc: "Putting it all together to build working websites." },
  { name: "Graphic Design", icon: "fa-solid fa-pen-nib", desc: "Creating logos and visuals with a clean, consistent look." },
  { name: "Photo Editing", icon: "fa-solid fa-camera-retro", desc: "Retouching and color grading photos to bring out the mood." },
  { name: "Video Editing", icon: "fa-solid fa-film", desc: "Cutting and polishing clips into smooth, engaging videos." },
];

/* Roles shown by the hero typewriter */
const ROLES = [
  "Web Developer",
  "Front-End Developer",
  "Creative Designer",
  "Graphic Designer",
  "Photo Editor",
  "Video Editor",
  "IT Professional",
  "UI/UX Enthusiast",
];

/* ==========================================================
   PROJECTS
   - featured: true -> listed under "Featured Projects", otherwise "Additional Projects"
   - client         -> shows "Developed for <client>"; leave out for personal projects
   - shots          -> images in assets/images/projects/. The first one is the card
                       preview, all of them appear in the details window.
                       The occ-voting, panagatan and park-and-go images are TEMPORARY
                       samples: replace them with real screenshots using the same file
                       names (or update the paths here).
   - tech: []       -> shows a "to be added" tag
   - url            -> leave "" and no project link is shown
   ========================================================== */
const IMG = "assets/images/projects/";
const PROJECTS = [
  {
    id: "occ-voting",
    featured: true,
    title: "OCC Voting System",
    category: "Voting System",
    client: "Opol Community College",
    desc: "A digital voting system developed for Opol Community College to manage and organize the student voting process.",
    highlights: ["Digital student voting", "Organized voting management"],
    tech: [], // EDIT ME: e.g. ["PHP", "MySQL"]
    shots: [IMG + "occ-voting-2.jpg", IMG + "occ-voting-1.jpg", IMG + "occ-voting-3.jpg"],
    url: "", // EDIT ME: live demo / repository link
  },
  {
    id: "panagatan-ordering",
    featured: true,
    title: "Panagatan Ordering System",
    category: "Ordering System",
    client: "Panagatan",
    desc: "An ordering management system developed for Panagatan, covering the full ordering flow from the menu to the finished order.",
    highlights: ["Ordering process", "Menu management", "Order tracking"],
    tech: [], // EDIT ME
    shots: [IMG + "panagatan-1.jpg", IMG + "panagatan-2.jpg", IMG + "panagatan-3.jpg"],
    url: "", // EDIT ME
  },
  {
    id: "park-and-go",
    featured: true,
    title: "Park & Go Car Parking System",
    category: "Parking System",
    client: "Park & Go",
    desc: "A car parking management system developed for Park & Go to keep track of parking spaces, vehicles and parking payments.",
    highlights: ["Parking space monitoring", "Vehicle management", "Parking transactions"],
    tech: [], // EDIT ME
    shots: [IMG + "park-and-go-1.jpg", IMG + "park-and-go-2.jpg", IMG + "park-and-go-3.jpg"],
    url: "", // EDIT ME
  },
  {
    id: "stnly-portfolio",
    title: "STNLY Portfolio Website",
    category: "Web Development",
    desc: "My personal portfolio: a responsive, dark and light themed site with animated sections, built from scratch with plain HTML, CSS and JavaScript.",
    highlights: ["Dark and light themes", "Responsive on every screen", "Animated sections"],
    tech: ["HTML", "CSS", "JavaScript"],
    shots: [IMG + "portfolio.jpg"],
    url: "#home",
    label: "View Site",
  },
  {
    id: "stnly-brand",
    title: "STNLY Brand Identity",
    category: "Branding",
    desc: "The STNLY logo mark and its black and orange palette, used across my portfolio, loader and favicon for one consistent look.",
    highlights: ["Logo mark", "Black and orange palette", "Used across the site and favicon"],
    tech: ["Graphic Design", "Branding"],
    shots: [IMG + "brand.jpg"],
    url: "",
  },
  {
    id: "portrait-photo",
    title: "Portrait & Photo Editing",
    category: "Photo Editing",
    desc: "Portrait retouching and color grading, from clean formal shots to moody night photos with balanced light and tone.",
    highlights: ["Portrait retouching", "Color grading"],
    tech: ["Photo Editing", "Color Grading"],
    shots: [IMG + "photo.jpg"],
    url: "",
  },
];
