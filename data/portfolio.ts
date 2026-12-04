import type {
  CompetencyGroup,
  NavLink,
  PersonalInfo,
  Project,
  ResumeData,
  TimelineItem,
} from "@/types";

export const personalInfo: PersonalInfo = {
  name: "Mostafa Raslan",
  handle: "@Raslan07",
  title: "Computer Science Student & Frontend Engineer",
  location: "Egypt",
  email: "raslanspeed007@gmail.com",
  github: "https://github.com/Raslan07",
  linkedin: "https://linkedin.com/in/mostafa-hussin-145414347",
  facebook: "https://www.facebook.com/raslanr7",
  age: 21,
  education: "Faculty of Science, CS Dept.",
  bio: [
    "I am a 21-year-old Computer Science student in Egypt at the Faculty of Science, Computer Science Department. I build web interfaces with React, Next.js, and TypeScript, and I implement algorithms in C++ and Python.",
    "My frontend work uses semantic HTML and CSS as a base for JavaScript, TypeScript, and React components structured with SOLID principles and Clean Architecture. My GitHub profile @Raslan07 holds 26+ repositories.",
    "I am currently learning Node.js and Express to build REST APIs alongside my frontend work. I also write structured prompts to assist debugging and code review.",
  ],
  languages: [
    { name: "Arabic", level: "Fluent", type: "primary" },
    { name: "English", level: "B1 Intermediate", type: "secondary" },
  ],
  facts: [
    { value: "26+", label: "Public GitHub repositories" },
    { value: "2022 to present", label: "B.Sc. Computer Science" },
  ],
};

export const skills: CompetencyGroup[] = [
  {
    area: "Frontend markup and styling",
    items: [
      "Semantic HTML5",
      "CSS Grid",
      "Flexbox",
      "Tailwind CSS",
      "Responsive layouts",
    ],
    context:
      "I used these across 10+ Frontend Mentor layout challenges and this portfolio.",
  },
  {
    area: "Client languages",
    items: [
      "JavaScript",
      "TypeScript",
      "DOM APIs",
      "Asynchronous fetch flows",
    ],
    context:
      "I use JavaScript and TypeScript for DOM updates, async API requests in Github-Finder, and typed React components.",
  },
  {
    area: "UI frameworks",
    items: [
      "React",
      "React Hooks",
      "Next.js App Router",
      "Vite",
      "Static and server rendering",
    ],
    context:
      "I built React exercises in Ultimate React Course and this portfolio with the Next.js App Router.",
  },
  {
    area: "Software architecture",
    items: [
      "SOLID principles",
      "Clean Architecture",
      "Design patterns",
      "Component composition",
    ],
    context:
      "I apply these principles to separate data models, state transitions, and UI rendering in React applications.",
  },
  {
    area: "Computer science fundamentals",
    items: [
      "C++",
      "Finite automata",
      "Data structures",
      "Algorithms",
      "Object-oriented programming",
    ],
    context:
      "I built Regex-Engine in C++ with finite automata and studied data structures and algorithms in university coursework.",
  },
  {
    area: "Python, SQL, and backend learning",
    items: [
      "Python",
      "NumPy",
      "Matplotlib",
      "SQL",
      "Node.js",
      "Prompt engineering",
    ],
    context:
      "I built Algorithms-Visualizer with Python, NumPy, and Matplotlib, write SQL for coursework, and am learning Node.js for backend APIs.",
  },
];

export const projects: Project[] = [
  {
    slug: "regex-engine",
    name: "Regex-Engine",
    status: "Public repository",
    summary:
      "A regular expression engine implemented in C++ without standard regex libraries.",
    mechanism:
      "Compiles pattern strings into finite automata to evaluate character matching directly.",
    // TODO: confirm C++ standard and benchmark metrics
    outcome:
      "Replaces standard library regex calls with an explicit finite-automaton matcher in C++.",
    stack: ["C++", "Finite Automata"],
    github: "https://github.com/Raslan07/Regex-Engine",
    live: null,
    featured: true,
  },
  {
    slug: "algorithms-visualizer",
    name: "Algorithms-Visualizer",
    status: "Public repository",
    summary:
      "A Python visualization tool that plots step-by-step algorithm execution.",
    mechanism:
      "Uses NumPy arrays to track intermediate states and Matplotlib to render each step visually.",
    // TODO: add specific algorithms covered & runtime/benchmark note if desired
    outcome:
      "Makes algorithm state changes observable across execution frames.",
    stack: ["Python", "NumPy", "Matplotlib"],
    github: "https://github.com/Raslan07/Algorithms-Visualizer",
    live: null,
    featured: true,
  },
  {
    slug: "frontend-mentor-designs",
    name: "Frontend Mentor Designs",
    status: "Public repository",
    summary:
      "Responsive web layout implementations built from Frontend Mentor design specifications.",
    mechanism:
      "Builds multi-breakpoint layouts with semantic HTML5, CSS Grid, and Flexbox.",
    outcome:
      "Collects 10+ completed responsive UI challenge layouts in one repository.",
    stack: ["HTML", "CSS", "Responsive"],
    github: "https://github.com/Raslan07/Front-end-Mentor-Designs",
    live: null,
    featured: true,
  },
  {
    slug: "github-finder",
    name: "Github-Finder",
    status: "Public repository",
    summary:
      "A web application that looks up GitHub developer profiles by username.",
    mechanism:
      "Queries the GitHub REST API from JavaScript and renders profile details and public repositories.",
    outcome:
      "Displays user metadata and repository lists on demand without a page reload.",
    stack: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/Raslan07/Github-Finder",
    live: null,
    featured: true,
  },
  {
    slug: "ultimate-react-course",
    name: "Ultimate React Course",
    status: "Public repository",
    summary:
      "A collection of React exercises and practice applications from the Ultimate React course.",
    mechanism:
      "Implements component state with React hooks, Context API, and modular Vite builds.",
    outcome:
      "Documents React state and component patterns across multiple standalone exercise projects.",
    stack: ["React", "JavaScript", "Vite"],
    github: "https://github.com/Raslan07/ultimate-react-course",
    live: null,
    featured: false,
  },
];

export const education: TimelineItem[] = [
  {
    date: "2022 to present",
    title: "B.Sc. Computer Science",
    institution: "Faculty of Science, CS Dept.",
    detail:
      "Undergraduate coursework in algorithms, data structures, object-oriented programming, and SQL.",
  },
  {
    date: "2022",
    title: "High School Diploma",
    institution: "Egypt",
    detail: "Science Track.",
  },
];

export const experience: TimelineItem[] = [
  {
    date: "2024 to present",
    title: "Frontend Engineering & Independent Projects",
    detail:
      "I build React, Next.js, and TypeScript applications and maintain 26+ repositories on GitHub.",
  },
  {
    date: "2024",
    title: "Ultimate React Course",
    detail:
      "I completed React training on hooks, Context API, state management, and component architecture.",
  },
  {
    date: "2023",
    title: "Frontend Mentor Challenges",
    detail:
      "I built 10+ responsive web layouts from design specifications with HTML and CSS.",
  },
  {
    date: "2023",
    title: "Computer Science Fundamentals",
    detail:
      "I practiced data structures, algorithms, and object-oriented programming in C++ for competitive programming.",
  },
  {
    date: "In progress",
    title: "Backend Development with Node.js",
    detail:
      "I am learning Node.js, Express, REST API design, and database integration.",
  },
];

export const resume: ResumeData = {
  summary:
    "Computer Science student at the Faculty of Science, Computer Science Department, in Egypt. I build web interfaces with React, Next.js, and TypeScript. I also write algorithm and automata projects in C++ and Python, and I am learning Node.js for backend REST APIs.",
  education,
  experience,
  languages: personalInfo.languages,
  coreStack: skills,
};

export const navLinks: NavLink[] = [
  { href: "/#about", label: "About" },
  { href: "/#skills", label: "Skills" },
  { href: "/#projects", label: "Projects" },
  { href: "/resume", label: "Resume" },
  { href: "/#contact", label: "Contact" },
];
