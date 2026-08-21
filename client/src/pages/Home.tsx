/**
 * Blue Hour Systems design reminder: cinematic midnight field, chartreuse signal accent,
 * Space Grotesk + DM Mono, asymmetric guided journey, functional data-like interactions.
 */
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Database,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";
import { assetPath } from "@/lib/assets";

const timeline = [
  {
    period: "2019—2023",
    location: "Pittsburgh, PA",
    title: "Mt. Lebanon High School",
    partners: "SHARP",
    copy: "Where a curiosity for systems, research, and meaningful collaboration began to take shape.",
    image: assetPath("mt-lebanon-timeline-logo_4f3f9ac6.webp"),
    roles: [{ organization: "SHARP", title: "FRC Team Experience", copy: "Hands-on team experience in the FIRST Robotics Competition community.", image: assetPath("jsm-sharp_284bd131.png") }],
  },
  {
    period: "2023—2024",
    location: "Johnstown, PA",
    title: "Pitt Johnstown",
    partners: "ECAC · Society of Women Engineers",
    copy: "A formative introduction to campus communities where technical study met teamwork and advocacy.",
    image: assetPath("jsm-matplotlib_538cef01.png"),
    roles: [
      { organization: "ECAC", title: "Varsity Valorant Player & Co-Captain", copy: "Competitive esports leadership across the varsity Valorant program.", image: assetPath("jsm-ecac_ca53440d.png") },
      { organization: "Society of Women Engineers", title: "Events Coordinator", copy: "Coordinated community-facing events for a technical student organization.", image: assetPath("jsm-swe_5268618a.png") },
    ],
  },
  {
    period: "2024—present",
    location: "Pittsburgh, PA",
    title: "Pitt Main",
    partners: "Pitt Computer Science Club · CVAL Team",
    copy: "Expanding a hands-on practice across software engineering, data science, and competitive technology projects.",
    image: assetPath("pitt-timeline-logo_af4b9fcd.svg"),
    roles: [
      { organization: "Pitt Computer Science Club", title: "Pitt Computer Science Club", copy: "A continuing technical community for collaboration, practice, and project work.", image: assetPath("jsm-cs-club_c5781458.png") },
      { organization: "CVAL Team", title: "CVAL Team", copy: "Competitive Valorant analysis and team-based technology work.", image: assetPath("jsm-cval-east_6ecbc162.png") },
    ],
  },
  {
    period: "2026—present",
    location: "Pittsburgh, PA",
    title: "Professional Experience",
    partners: "Software engineering · enterprise transformation",
    copy: "Applied engineering roles translating technical work into outcomes for community and enterprise teams.",
    roles: [
      { organization: "East End Cooperative Ministry", title: "Software Engineering Intern", copy: "Software engineering experience supporting a Pittsburgh community organization.", image: assetPath("jsm-eecm_f6c0fe57.png") },
      { organization: "BNY", title: "Enterprise Transformation Office Intern", copy: "Enterprise transformation work in a global financial-services environment.", image: assetPath("jsm-bny-official_5a2dc19f.png") },
    ],
  },
];

const heroStarField = Array.from({ length: 180 }, (_, index) => ({
  angle: (index * 37 + (index % 5) * 11) % 360,
  radius: 190 + (index % 17) * 31,
  size: 1 + (index % 4) * .65,
  delay: (index % 13) * -.39,
  duration: 26 + (index % 11) * 3.5,
}));

const skillNodes = [
  { name: "Python", x: 16, y: 25, icon: "Py", projects: ["redfin", "emotion", "valorant"] },
  { name: "SQL", x: 31, y: 68, icon: "SQL", projects: ["redfin", "valorant"] },
  { name: "Java", x: 69, y: 21, icon: "J", projects: ["codel"] },
  { name: "JavaScript", x: 78, y: 53, icon: "JS", projects: ["site", "codel", "valorant"] },
  { name: "Node.js", x: 42, y: 18, icon: "N", projects: ["site", "valorant"] },
  { name: "React", x: 56, y: 76, icon: "R", projects: ["site", "valorant"] },
  { name: "MongoDB", x: 86, y: 78, icon: "M", projects: ["valorant"] },
  { name: "CRM Database Mgmt.", x: 9, y: 78, icon: "DB", projects: ["valorant"] },
  { name: "Git", x: 22, y: 45, icon: "G", projects: ["site", "codel", "valorant"] },
  { name: "GitLab", x: 57, y: 42, icon: "GL", projects: ["valorant"] },
  { name: "GitHub Copilot", x: 92, y: 30, icon: "GH", projects: ["site", "codel"] },
  { name: "Claude", x: 38, y: 88, icon: "AI", projects: ["site", "codel"] },
  { name: "Cursor", x: 74, y: 90, icon: "Cu", projects: ["site", "codel"] },
  { name: "Data Visualization", x: 47, y: 58, icon: "DV", projects: ["redfin", "valorant"] },
  { name: "Financial Modeling", x: 8, y: 58, icon: "FM", projects: ["redfin"] },
  { name: "AWS", x: 89, y: 60, icon: "AWS", projects: ["site", "valorant"] },
];

const heroVortexStars = [
  [8, 69, 1.1, 6.3, .2], [27, 80, 1.8, 8.1, 1.4], [43, 72, 1.2, 5.6, .7], [62, 87, 2.1, 9.2, 2.6], [79, 67, 1.3, 7.4, 1.1], [96, 82, 1.8, 6.7, 3.3], [115, 73, 1.1, 8.7, 2.1], [132, 88, 2.3, 7.1, 1.7], [149, 66, 1.4, 5.9, .4], [168, 84, 1.9, 8.8, 2.9], [187, 70, 1.2, 6.1, 1.2], [208, 86, 2.4, 9.4, 3.6], [226, 68, 1.4, 7.7, .8], [246, 82, 1.9, 6.5, 2.4], [266, 71, 1.2, 8.5, 1.5], [286, 87, 2.1, 7.3, 3.1], [308, 69, 1.5, 6.8, .3], [328, 81, 2.2, 9.1, 2.7], [346, 73, 1.3, 7.6, 1.9], [366, 86, 1.8, 6.2, 3.4],
];

const projectNodes = [
  { id: "redfin", name: "Redfin Market Research", x: 40, y: 35, type: "research" },
  { id: "emotion", name: "AI-Emotion Detector", x: 62, y: 62, type: "model" },
  { id: "site", name: "This Website", x: 50, y: 12, type: "portfolio" },
  { id: "codel", name: "Codel", x: 72, y: 36, type: "game" },
  { id: "valorant", name: "Valorant Analyzer", x: 26, y: 59, type: "analytics" },
];

const projects = [
  {
    id: "redfin",
    index: "01",
    title: "Redfin Market Research",
    type: "Data science · 2019 / 2021 / 2023",
    palette: "chartreuse",
    image: assetPath("jsm-pitt-research-upscaled_5f4adacf.png"),
    tags: ["pandas", "matplotlib", "geopandas"],
    description:
      "Analyzed Redfin’s U.S. housing market data by state and Pennsylvania ZIP code to observe cumulative adjusted value changes month to month.",
    detail:
      "Filtered and cleaned large housing datasets with pandas, then built geographic and time-based visualizations in matplotlib and geopandas to surface patterns across key market cycles.",
    repoUrl: "https://github.com/JSakMad/HousingMarketResearch",
    liveUrl: null,
  },
  {
    id: "emotion",
    index: "02",
    title: "AI-Emotion Detector",
    type: "Machine learning · Computer vision",
    palette: "blue",
    image: assetPath("jsm-emotion-detector-original_443ca5e9.webp"),
    tags: ["Python", "OpenCV", "TensorFlow"],
    description:
      "A facial-expression model that detects a face through a webcam feed and returns an emotion prediction with accuracy information.",
    detail:
      "The system draws a live bounding box around each detected face, routing the resulting image data through a TensorFlow model trained to classify human emotion.",
    repoUrl: "https://github.com/JSakMad/Emotion-Detector",
    liveUrl: null,
  },
  {
    id: "site",
    index: "03",
    title: "This Website",
    type: "Portfolio · October 2023—ongoing",
    palette: "ink",
    image: assetPath("jsm-field-atlas-project-mark_1a675a59.webp"),
    tags: ["React", "JavaScript", "CSS"],
    description:
      "An evolving portfolio created to translate technical work, coursework, and career direction into one connected visual experience.",
    detail:
      "Built with React, JavaScript, and CSS, the portfolio continues to evolve alongside new projects and learning milestones.",
    repoUrl: null,
    liveUrl: null,
  },
  {
    id: "codel",
    index: "04",
    title: "Codel",
    type: "Open source · Game design",
    palette: "orange",
    image: assetPath("jsm-codel-original_14a653d8.webp"),
    tags: ["JavaScript", "HTML", "CSS"],
    description:
      "An open-source, browser-based Wordle-like code-solving game built for playful, repeatable technical challenges.",
    detail:
      "Codel combines a simple visual language with code-focused puzzle mechanics. It is published through GitHub Pages for accessible browser play.",
    repoUrl: "https://github.com/JSakMad/Codel",
    liveUrl: "https://jsakmad.github.io/Codel/",
  },
  {
    id: "valorant",
    index: "05",
    title: "Valorant Analyzer",
    type: "Esports analytics · Web app",
    palette: "violet",
    image: assetPath("jsm-valorant-cover_e1f370d4.jpg"),
    tags: ["React", "Data viz", "Analytics"],
    description:
      "A web application for the esports club’s Valorant team to investigate seasonal performance and identify game-level trends.",
    detail:
      "The project turns match performance into a focused analytical environment, helping a competitive team review its season with clearer context.",
    repoUrl: "https://github.com/JSakMad/Valorant-Analyzer",
    liveUrl: "https://jsakmad.github.io/Valorant-Analyzer/",
  },
];

type DegreeCourse = {
  name: string;
  branch: "Computer Science" | "Finance";
  level: number;
  requires: string[];
};

const degreeCourses: DegreeCourse[] = [
  { name: "INTRO TO PROGRAMMING", branch: "Computer Science", level: 1, requires: [] },
  { name: "CALCULUS 1", branch: "Computer Science", level: 1, requires: [] },
  { name: "DISCRETE MATH", branch: "Computer Science", level: 1, requires: [] },
  { name: "INTERMEDIATE PROGRAMMING", branch: "Computer Science", level: 2, requires: ["INTRO TO PROGRAMMING"] },
  { name: "CALCULUS 2", branch: "Computer Science", level: 2, requires: ["CALCULUS 1"] },
  { name: "LINEAR ALGEBRA", branch: "Computer Science", level: 2, requires: ["CALCULUS 2"] },
  { name: "STATISTICS", branch: "Computer Science", level: 2, requires: [] },
  { name: "DATA STRUCTURES & ALGORITHMS 1", branch: "Computer Science", level: 3, requires: ["INTERMEDIATE PROGRAMMING", "DISCRETE MATH"] },
  { name: "AUTOMATA THEORY", branch: "Computer Science", level: 3, requires: ["DISCRETE MATH"] },
  { name: "DATA STRUCTURES & ALGORITHMS 2", branch: "Computer Science", level: 4, requires: ["DATA STRUCTURES & ALGORITHMS 1"] },
  { name: "SYSTEMS SOFTWARE", branch: "Computer Science", level: 4, requires: ["DATA STRUCTURES & ALGORITHMS 1"] },
  { name: "SOFTWARE ENGINEERING", branch: "Computer Science", level: 4, requires: ["DATA STRUCTURES & ALGORITHMS 1"] },
  { name: "FUNDAMENTALS OF MACHINE LEARNING", branch: "Computer Science", level: 5, requires: ["LINEAR ALGEBRA", "STATISTICS", "INTERMEDIATE PROGRAMMING"] },
  { name: "ACCOUNTING PRINCIPLES", branch: "Finance", level: 1, requires: [] },
  { name: "MICROECONOMICS", branch: "Finance", level: 1, requires: [] },
  { name: "MACROECONOMICS", branch: "Finance", level: 1, requires: [] },
  { name: "INFORMATION SYSTEMS", branch: "Finance", level: 1, requires: [] },
  { name: "MANAGERIAL ACCOUNTING", branch: "Finance", level: 2, requires: ["ACCOUNTING PRINCIPLES"] },
  { name: "FINANCE PRINCIPLES", branch: "Finance", level: 2, requires: ["ACCOUNTING PRINCIPLES", "MICROECONOMICS", "MACROECONOMICS"] },
  { name: "BUSINESS ANALYTICS 1", branch: "Finance", level: 2, requires: ["STATISTICS"] },
  { name: "CORPORATE FINANCE", branch: "Finance", level: 3, requires: ["FINANCE PRINCIPLES"] },
  { name: "INVESTMENT MANAGEMENT", branch: "Finance", level: 3, requires: ["FINANCE PRINCIPLES"] },
  { name: "BUSINESS ANALYTICS 2", branch: "Finance", level: 3, requires: ["BUSINESS ANALYTICS 1"] },
  { name: "FINANCIAL MODELING", branch: "Finance", level: 4, requires: ["FINANCE PRINCIPLES", "INTRO TO PROGRAMMING"] },
  { name: "DECISION ANALYTICS", branch: "Finance", level: 4, requires: ["BUSINESS ANALYTICS 2"] },
];

const degreeStages = ["Seed", "Foundations", "Core skills", "Advanced study", "Applied systems", "Specialization"];

const outcomeMetrics = [
  { target: 3, suffix: "", label: "Technical internships", decimals: 0 },
  { target: 18, suffix: "+", label: "Tools learned", decimals: 0 },
  { target: 5, suffix: "+", label: "Projects developed", decimals: 0 },
  { target: 3.97, suffix: "", label: "Combined GPA", decimals: 2 },
];

type LogoSkill = { name: string; logo?: string; mark?: string };

const logoSkills: LogoSkill[] = [
  { name: "Python", logo: "https://cdn.simpleicons.org/python/3776AB" }, { name: "pandas", logo: "https://cdn.simpleicons.org/pandas/150458" }, { name: "NumPy", logo: "https://cdn.simpleicons.org/numpy/4DABCF" }, { name: "Matplotlib", logo: assetPath("jsm-tableau_e4960b49.png") }, { name: "SQL", logo: "https://cdn.simpleicons.org/postgresql/4169E1" }, { name: "Java", logo: "https://cdn.simpleicons.org/openjdk/ED8B00" }, { name: "JavaScript", logo: "https://cdn.simpleicons.org/javascript/F7DF1E" }, { name: "Node.js", logo: "https://cdn.simpleicons.org/nodedotjs/5FA04E" }, { name: "React", logo: "https://cdn.simpleicons.org/react/61DAFB" }, { name: "MongoDB", logo: "https://cdn.simpleicons.org/mongodb/47A248" }, { name: "Raiser's Edge CRM", mark: "RE" }, { name: "Git", logo: "https://cdn.simpleicons.org/git/F05032" }, { name: "GitLab", logo: "https://cdn.simpleicons.org/gitlab/FC6D26" }, { name: "GitHub Copilot", logo: "https://cdn.simpleicons.org/githubcopilot/FFFFFF" }, { name: "Claude", logo: "https://cdn.simpleicons.org/anthropic/D4A27F" }, { name: "Cursor", logo: "https://cdn.simpleicons.org/cursor/FFFFFF" }, { name: "Tableau", logo: assetPath("jsm-pitt-johnstown-official_4bfea920.webp") }, { name: "AWS", logo: assetPath("jsm-aws-official_a4493ab6.png") },
];

type DegreeEdge = { id: string; source: string; target: string; x1: number; y1: number; x2: number; y2: number };

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.58 } },
};

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Home() {
  const [activeTimeline, setActiveTimeline] = useState(0);
  const [activeSkill, setActiveSkill] = useState<string | null>("Python");
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[number] | null>(null);
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
  const [degreeStage, setDegreeStage] = useState(0);
  const [degreeEdges, setDegreeEdges] = useState<DegreeEdge[]>([]);
  const [reelPaused, setReelPaused] = useState(false);
  const [cylinderRotation, setCylinderRotation] = useState(0);
  const [motionReduced, setMotionReduced] = useState(false);
  const [outcomeValues, setOutcomeValues] = useState(() => outcomeMetrics.map(() => 0));
  const timelineRefs = useRef<(HTMLElement | null)[]>([]);
  const reelRef = useRef<HTMLDivElement | null>(null);
  const carouselPauseUntilRef = useRef(0);
  const manualSpinTimerRef = useRef(0);
  const [manualSpinning, setManualSpinning] = useState(false);
  const degreeRef = useRef<HTMLElement | null>(null);
  const degreeTreeRef = useRef<HTMLDivElement | null>(null);
  const outcomesRef = useRef<HTMLElement | null>(null);
  const outcomesHasRunRef = useRef(false);
  const heroStarsRef = useRef<HTMLDivElement | null>(null);
  const pointerPositionRef = useRef({ x: -1, y: -1 });
  const activeReactiveRef = useRef<HTMLElement | null>(null);
  const cursorModeRef = useRef<"star" | "hole" | null>(null);
  const [cursorBurst, setCursorBurst] = useState<{ id: number; x: number; y: number; mode: "star" | "hole" } | null>(null);
  const reducedMotion = useReducedMotion();
  const motionDisabled = Boolean(reducedMotion || motionReduced);

  const selectedSkill = useMemo(
    () => skillNodes.find((skill) => skill.name === activeSkill) ?? null,
    [activeSkill],
  );
  const selectedCourseDetail = useMemo(
    () => degreeCourses.find((course) => course.name === selectedCourse) ?? null,
    [selectedCourse],
  );
  const activeCoursePath = useMemo(() => {
    const path = new Set<string>();
    const trace = (courseName: string) => {
      if (path.has(courseName)) return;
      path.add(courseName);
      degreeCourses.find((course) => course.name === courseName)?.requires.forEach(trace);
    };
    if (selectedCourse) trace(selectedCourse);
    return path;
  }, [selectedCourse]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length) {
          const nearest = visible.sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
          const index = timelineRefs.current.findIndex((node) => node === nearest.target);
          if (index >= 0) setActiveTimeline(index);
        }
      },
      { rootMargin: "-32% 0px -45% 0px", threshold: [0.2, 0.5, 0.8] },
    );
    timelineRefs.current.forEach((node) => node && observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateDegreeStage = () => {
      const section = degreeRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (window.innerHeight * 0.78 - rect.top) / Math.max(rect.height * 0.74, 1)));
      setDegreeStage(Math.min(5, Math.max(0, Math.floor(progress * 6))));
    };
    updateDegreeStage();
    window.addEventListener("scroll", updateDegreeStage, { passive: true });
    window.addEventListener("resize", updateDegreeStage);
    return () => {
      window.removeEventListener("scroll", updateDegreeStage);
      window.removeEventListener("resize", updateDegreeStage);
    };
  }, []);

  useEffect(() => {
    if (motionDisabled) return;
    let frameId = 0;
    let previous = performance.now();
    const move = (now: number) => {
      const elapsed = Math.min(now - previous, 64);
      previous = now;
      if (!reelPaused && now >= carouselPauseUntilRef.current) {
        setCylinderRotation((current) => current - elapsed * 0.009);
      }
      frameId = requestAnimationFrame(move);
    };
    frameId = requestAnimationFrame(move);
    return () => cancelAnimationFrame(frameId);
  }, [motionDisabled, reelPaused]);

  const rotateCarousel = (direction: 1 | -1) => {
    const step = 360 / projects.length;
    const activeIndex = ((Math.round(-cylinderRotation / step) % projects.length) + projects.length) % projects.length;
    const targetIndex = (activeIndex + direction + projects.length) % projects.length;
    const targetBase = -targetIndex * step;
    const targetRotation = targetBase + Math.round((cylinderRotation - targetBase) / 360) * 360;
    carouselPauseUntilRef.current = performance.now() + 3600;
    window.clearTimeout(manualSpinTimerRef.current);
    setManualSpinning(true);
    setCylinderRotation(targetRotation);
    manualSpinTimerRef.current = window.setTimeout(() => setManualSpinning(false), 780);
  };

  useEffect(() => {
    let timer = 0;
    const drawEdges = () => {
      const shell = degreeTreeRef.current;
      if (!shell) return;
      const shellBox = shell.getBoundingClientRect();
      const byCourse = new Map(Array.from(shell.querySelectorAll<HTMLElement>("[data-course]")).map((element) => [element.dataset.course ?? "", element]));
      setDegreeEdges(degreeCourses.flatMap((course) => {
        if (course.level > degreeStage) return [];
        const target = byCourse.get(course.name);
        if (!target) return [];
        const targetBox = target.getBoundingClientRect();
        return course.requires.flatMap((requirement) => {
          const source = byCourse.get(requirement);
          if (!source) return [];
          const sourceBox = source.getBoundingClientRect();
          return [{ id: `${requirement}-${course.name}`, source: requirement, target: course.name, x1: sourceBox.left - shellBox.left + sourceBox.width / 2, y1: sourceBox.bottom - shellBox.top, x2: targetBox.left - shellBox.left + targetBox.width / 2, y2: targetBox.top - shellBox.top }];
        });
      }));
    };
    const frame = requestAnimationFrame(drawEdges);
    timer = window.setTimeout(drawEdges, 590);
    window.addEventListener("resize", drawEdges);
    return () => { cancelAnimationFrame(frame); window.clearTimeout(timer); window.removeEventListener("resize", drawEdges); };
  }, [degreeStage]);

  const activateReactiveCursor = (section: HTMLElement, target: Element | null, clientX: number, clientY: number) => {
    const previous = activeReactiveRef.current;
    if (previous && previous !== section) previous.classList.remove("pointer-active", "pointer-over-control");
    const nextMode = section.classList.contains("star-reactive") ? "star" : "hole";
    if (cursorModeRef.current && cursorModeRef.current !== nextMode) setCursorBurst({ id: Date.now(), x: clientX, y: clientY, mode: nextMode });
    cursorModeRef.current = nextMode;
    activeReactiveRef.current = section;
    const bounds = section.getBoundingClientRect();
    section.style.setProperty("--pointer-x", `${clientX - bounds.left}px`);
    section.style.setProperty("--pointer-y", `${clientY - bounds.top}px`);
    section.classList.add("pointer-active");
    section.classList.toggle("pointer-over-control", Boolean(target?.closest("button, a, [role='button']")));
  };
  const handleStarMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (motionDisabled) return;
    pointerPositionRef.current = { x: event.clientX, y: event.clientY };
    activateReactiveCursor(event.currentTarget, event.target as Element, event.clientX, event.clientY);
    if (event.currentTarget.id === "top" && heroStarsRef.current) {
      Array.from(heroStarsRef.current.children).forEach((star) => {
        const box = (star as HTMLElement).getBoundingClientRect();
        const dx = box.left + box.width / 2 - event.clientX;
        const dy = box.top + box.height / 2 - event.clientY;
        const distance = Math.max(1, Math.hypot(dx, dy));
        const force = Math.max(0, 1 - distance / 250) * 26;
        (star as HTMLElement).style.setProperty("--scatter-x", `${(dx / distance) * force}px`);
        (star as HTMLElement).style.setProperty("--scatter-y", `${(dy / distance) * force}px`);
      });
    }
  };
  const handleStarLeave = (event: ReactPointerEvent<HTMLElement>) => {
    event.currentTarget.classList.remove("pointer-active", "pointer-over-control");
    if (event.currentTarget.id === "top" && heroStarsRef.current) Array.from(heroStarsRef.current.children).forEach((star) => { (star as HTMLElement).style.setProperty("--scatter-x", "0px"); (star as HTMLElement).style.setProperty("--scatter-y", "0px"); });
    if (activeReactiveRef.current === event.currentTarget) activeReactiveRef.current = null;
  };

  useEffect(() => {
    const synchronizeCursor = () => {
      const { x, y } = pointerPositionRef.current;
      if (x < 0 || y < 0) return;
      const target = document.elementFromPoint(x, y);
      const section = target?.closest<HTMLElement>(".star-reactive, .light-reactive");
      if (section) activateReactiveCursor(section, target, x, y);
      else if (activeReactiveRef.current) { activeReactiveRef.current.classList.remove("pointer-active", "pointer-over-control"); activeReactiveRef.current = null; }
    };
    window.addEventListener("scroll", synchronizeCursor, { passive: true });
    window.addEventListener("resize", synchronizeCursor);
    return () => { window.removeEventListener("scroll", synchronizeCursor); window.removeEventListener("resize", synchronizeCursor); };
  }, []);

  useEffect(() => {
    if (!motionReduced) return;
    activeReactiveRef.current?.classList.remove("pointer-active", "pointer-over-control", "galaxy-disturbed");
    activeReactiveRef.current = null;
    setCursorBurst(null);
  }, [motionReduced]);

  useEffect(() => {
    const section = outcomesRef.current;
    if (!section) return;
    let frameId = 0;
    const finish = () => setOutcomeValues(outcomeMetrics.map((metric) => metric.target));
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || outcomesHasRunRef.current) return;
      outcomesHasRunRef.current = true;
      if (motionDisabled) { finish(); observer.disconnect(); return; }
      const startedAt = performance.now();
      const animate = (now: number) => {
        const progress = Math.min(1, (now - startedAt) / 1450);
        setOutcomeValues(outcomeMetrics.map((metric) => {
          if (progress < 0.54) return Math.random() * metric.target * 1.85;
          const settle = (progress - 0.54) / 0.46;
          return metric.target * (1 - Math.pow(1 - settle, 3));
        }));
        if (progress < 1) frameId = requestAnimationFrame(animate);
        else finish();
      };
      frameId = requestAnimationFrame(animate);
      observer.disconnect();
    }, { threshold: 0.38 });
    observer.observe(section);
    return () => { observer.disconnect(); cancelAnimationFrame(frameId); };
  }, [motionDisabled]);

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>(".section-heading, .outcomes-intro"));
    if (motionDisabled) { targets.forEach((target) => target.classList.add("is-revealed")); return; }
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("is-revealed"); observer.unobserve(entry.target); }
    }), { threshold: 0.16 });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [motionDisabled]);

  return (
    <main className={`site-shell ${motionReduced ? "motion-paused" : ""}`}>
      {cursorBurst && <span key={cursorBurst.id} className={`cursor-supernova to-${cursorBurst.mode}`} style={{ left: cursorBurst.x, top: cursorBurst.y }} aria-hidden="true" />}
      <header className="topbar" aria-label="Primary navigation">
        <button className="brand-lockup" onClick={() => scrollToId("top")} aria-label="Return to top">
          <img src={assetPath("jsm-signal-mark_1ccd833a.webp")} alt="JSM signal mark" />
          <span>JSM<span className="brand-slash">/</span>FIELD ATLAS</span>
        </button>
        <nav>
          <button onClick={() => scrollToId("journey")}>Journey</button>
          <button onClick={() => scrollToId("constellation")}>Systems</button>
          <button onClick={() => scrollToId("work")}>Work</button>
          <button className="motion-toggle" type="button" role="switch" aria-checked={motionReduced} onClick={() => setMotionReduced((value) => !value)}><span aria-hidden="true" /> Motion FX</button>
          <a href="#/resume" className="nav-resume">Resume <ArrowUpRight size={14} /></a><button onClick={() => scrollToId("contact")} className="nav-contact">Open a line <ArrowUpRight size={14} /></button>
        </nav>
      </header>

      <section id="top" className="hero section-anchor star-reactive" data-section="00 / FIELD" onPointerMove={handleStarMove} onPointerLeave={handleStarLeave}>
        <div className="hero-image" aria-hidden="true" />
        <div className="hero-noise" aria-hidden="true" />
        <div ref={heroStarsRef} className="hero-starfield" aria-hidden="true">{heroStarField.map((star, index) => <i key={index} data-hero-star style={{ "--arc-angle": `${star.angle}deg`, "--arc-radius": `${star.radius}px`, "--field-star-size": `${star.size}px`, "--field-delay": `${star.delay}s`, "--field-duration": `${star.duration}s` } as CSSProperties}><b /></i>)}</div>
        <span className="void-field" aria-hidden="true" />
        <span className="pointer-star" aria-hidden="true" />
        <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.1 } } }} className="hero-content">
          <motion.p variants={fadeUp} className="eyebrow"><span /> Computer science × finance</motion.p>
          <motion.div variants={fadeUp} className="headshot-placeholder" role="img" aria-label="Headshot of Joshua Sakolsky-Madaras">
            <img src={assetPath("jsm-headshot_21baf78d.jpg")} alt="Joshua Sakolsky-Madaras" />
          </motion.div>
          <motion.h1 variants={fadeUp}>Joshua<br /><em>Sakolsky-Madaras</em></motion.h1>
          <motion.div variants={fadeUp} className="hero-footer">
            <p>Pursuing a Dual Degree in <strong>Computer Science</strong> and <strong>Finance</strong>. Expected graduation: <strong>May 2027.</strong></p>
            <button className="round-scroll" onClick={() => scrollToId("journey")} aria-label="Explore portfolio journey"><ArrowDownRight size={25} /></button>
          </motion.div>
        </motion.div>
        <div className="hero-corner-note"><span>BASED IN</span><strong>PITTSBURGH, PA</strong></div>
      </section>

      <section id="journey" className="timeline-section section-anchor light-reactive" data-section="01 / PATH" onPointerMove={handleStarMove} onPointerLeave={handleStarLeave}>
        <span className="pointer-hole" aria-hidden="true" />
        <div className="section-heading timeline-heading">
          <div><h2>Every system<br />starts <em>somewhere</em></h2></div>
          <p className="section-lede">A growing record of communities, study, and work that shaped how I build.</p>
        </div>
        <div className="timeline-layout">
          <div className="timeline-list">
            {timeline.map((item, index) => (
              <motion.article
                key={item.title}
                ref={(node) => { timelineRefs.current[index] = node; }}
                className={`timeline-entry ${activeTimeline === index ? "is-active" : ""}`}
                initial={reducedMotion ? false : { opacity: 0, y: 28 }}
                whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.55 }}
              >
                <div className="timeline-pin"><b>{String(index + 1).padStart(2, "0")}</b></div>
                <div className="timeline-date"><span>{item.period}</span><small>{item.location}</small></div>
                <div className="timeline-copy"><p className="timeline-partners">{item.partners}</p><h3>{item.title}</h3><p>{item.copy}</p><div className="timeline-subroles">{item.roles.map((role) => <article key={`${role.organization}-${role.title}`} className="timeline-subrole"><div className="subrole-mark">{role.image ? <img src={role.image} alt={`${role.organization} logo`} /> : <b>{String("mark" in role ? role.mark : role.organization.slice(0, 4))}</b>}</div><div><p>{role.organization}</p><h4>{role.title}</h4><span>{role.copy}</span></div></article>)}</div></div>
                {item.image && <figure className={`timeline-image timeline-image-${index + 1}`}><img src={item.image} alt={`${item.title} visual`} /></figure>}
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="constellation" className="constellation-section section-anchor star-reactive" data-section="02 / SYSTEMS" onPointerMove={handleStarMove} onPointerLeave={handleStarLeave}>
        <div className="constellation-bg" aria-hidden="true" />
        <span className="void-field" aria-hidden="true" />
        <span className="pointer-star" aria-hidden="true" />
        <div className="section-heading constellation-heading">
          <div><h2>Forming<br /><em>connections</em></h2></div>
          <p className="section-lede">Select a skill to trace the projects it activates.</p>
        </div>
        <div className="constellation-legend"><span className="legend-skill" /> Skill node <span className="legend-project" /> Project node</div>
        <div className="constellation-map" role="group" aria-label="Interactive skills and projects constellation">
          <svg className="constellation-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {skillNodes.flatMap((skill) => skill.projects.map((projectId) => {
              const project = projectNodes.find((node) => node.id === projectId)!;
              const lit = selectedSkill?.name === skill.name;
              return <line key={`${skill.name}-${projectId}`} x1={skill.x} y1={skill.y} x2={project.x} y2={project.y} className={lit ? "line-active" : ""} />;
            }))}
          </svg>
          {projectNodes.map((node) => (
            <div key={node.id} className={`project-node project-${node.type}`} style={{ left: `${node.x}%`, top: `${node.y}%` }}><i /><span>{node.name}</span></div>
          ))}
          {skillNodes.map((skill, index) => (
            <button
              key={skill.name}
              className={`skill-node ${activeSkill === skill.name ? "selected" : ""} ${skill.x > 70 ? "label-left" : ""}`}
              style={{ left: `${skill.x}%`, top: `${skill.y}%`, animationDelay: `${index * -0.42}s` }}
              onClick={() => setActiveSkill(activeSkill === skill.name ? null : skill.name)}
              aria-pressed={activeSkill === skill.name}
            ><span className="skill-symbol">{skill.icon}</span><span className="skill-name">{skill.name}</span></button>
          ))}
        </div>
        <p className="map-readout">{selectedSkill ? <><span>ACTIVE SIGNAL</span> {selectedSkill.name} connects to <strong>{selectedSkill.projects.length} project{selectedSkill.projects.length !== 1 ? "s" : ""}</strong>.</> : "Choose a skill node to reveal its project connections."}</p>
        <div className="skills-marquee" aria-label="Technology and tool summary">
          <div className="skills-marquee-label"><span>TOOLKIT</span><strong>18 SIGNALS</strong></div>
          <div className="skills-marquee-window"><div className="skills-marquee-track">{[...logoSkills, ...logoSkills].map((skill, index) => <div key={`${skill.name}-${index}`} className="logo-skill">{skill.mark ? <b className="logo-skill-mark">{skill.mark}</b> : <img src={skill.logo} alt="" />}<span>{skill.name}</span></div>)}</div></div>
        </div>
      </section>

      <section id="work" className="work-section section-anchor light-reactive" data-section="03 / WORK" onPointerMove={handleStarMove} onPointerLeave={handleStarLeave}>
        <span className="pointer-hole" aria-hidden="true" />
        <div className="section-heading work-heading"><div><h2>Made to be<br /><em>investigated</em></h2></div></div>
        <p className="reel-hint">A living archive in rotation. <strong>Hover, focus, or select a project to take control.</strong></p>
        <div className="cylinder-controls" aria-label="Project carousel controls"><button type="button" onClick={() => rotateCarousel(-1)} aria-label="Show previous project"><ArrowLeft size={16} /></button><span>MANUAL ORBIT</span><button type="button" onClick={() => rotateCarousel(1)} aria-label="Show next project"><ArrowRight size={16} /></button></div>
        <div className="project-reel" ref={reelRef} tabIndex={0} role="region" aria-roledescription="3D project carousel" aria-label="3D project carousel. Use left and right arrow keys to change projects." onKeyDown={(event) => { if (event.key === "ArrowLeft") { event.preventDefault(); rotateCarousel(-1); } if (event.key === "ArrowRight") { event.preventDefault(); rotateCarousel(1); } }} onMouseEnter={() => setReelPaused(true)} onMouseLeave={() => setReelPaused(false)} onFocusCapture={() => setReelPaused(true)} onBlurCapture={() => setReelPaused(false)}>
          <div className={`project-cylinder ${manualSpinning ? "is-manual-spin" : ""}`} style={{ "--cylinder-rotation": `${cylinderRotation}deg` } as CSSProperties}>
          {projects.map((project, index) => (
            <motion.article key={project.id} data-project-card className={`project-card tone-${project.palette}`} style={{ "--cylinder-angle": `${index * 72}deg` } as CSSProperties}>
              <button className="project-card-hit" onClick={() => setSelectedProject(project)} aria-label={`Open ${project.title} project details`} />
              <div className={`project-visual project-visual-${project.id}`}><img src={project.image} alt={`${project.title} project visual`} /><span>{project.index}</span></div>
              <div className="project-card-content"><p>{project.type}</p><h3>{project.title}</h3><div>{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><ArrowUpRight className="project-arrow" size={22} /></div>
            </motion.article>
          ))}
          </div>
        </div>
      </section>

      <section id="degree" ref={degreeRef} className="degree-section section-anchor star-reactive" data-section="04 / ROOTS" onPointerMove={handleStarMove} onPointerLeave={handleStarLeave}>
        <div className="degree-art" aria-hidden="true" />
        <span className="void-field" aria-hidden="true" />
        <span className="pointer-star" aria-hidden="true" />
        <div className="section-heading degree-heading"><div><h2>A tree that<br /><em>always grows</em></h2></div><p className="section-lede">Scroll to grow the degree system from prerequisites to specialized work. Select any revealed course to inspect its dependencies.</p></div>
        <div className={`degree-lab stage-${degreeStage}`} aria-label={`Degree prerequisite tree: ${degreeStages[degreeStage]}`}>
          <div className={`degree-tree-shell ${selectedCourse ? "is-path-active" : ""}`} ref={degreeTreeRef}>
            <svg className="degree-edge-overlay" width="100%" height="100%" aria-hidden="true">{degreeEdges.map((edge) => { const bend = Math.max(34, Math.abs(edge.y2 - edge.y1) * 0.42); return <path className={selectedCourse && activeCoursePath.has(edge.source) && activeCoursePath.has(edge.target) ? "path-active" : ""} key={edge.id} d={`M ${edge.x1} ${edge.y1} C ${edge.x1} ${edge.y1 + bend}, ${edge.x2} ${edge.y2 - bend}, ${edge.x2} ${edge.y2}`} />; })}</svg>
            <div className="degree-root-node"><span>ROOT NODE</span><strong>DUAL DEGREE</strong><small>COMPUTER SCIENCE × FINANCE</small></div>
            <div className="degree-tree-branches">
              {(["Computer Science", "Finance"] as const).map((branch) => (
                <article key={branch} className={`degree-tree-branch ${branch === "Computer Science" ? "tree-cs" : "tree-finance"}`}>
                  <header>{branch === "Computer Science" ? <Code2 size={18} /> : <Database size={18} />}<span>{branch}</span></header>
                  {[1, 2, 3, 4, 5].map((level) => {
                    const courses = degreeCourses.filter((course) => course.branch === branch && course.level === level);
                    if (!courses.length) return null;
                    return <div key={level} className={`tree-level level-${level} ${degreeStage >= level ? "is-grown" : ""}`}>
                      <div className="tree-level-label">LEVEL {level}<i /></div>
                      <div className="tree-course-list">{courses.map((course) => <button key={course.name} data-course={course.name} onClick={() => setSelectedCourse(course.name)} className={`tree-course ${selectedCourse === course.name ? "selected" : ""} ${activeCoursePath.has(course.name) ? "path-node" : ""}`}><span>{course.name}</span>{course.requires.length > 0 && <small>← {course.requires.join(" + ")}</small>}</button>)}</div>
                    </div>;
                  })}
                </article>
              ))}
            </div>
          </div>
        </div>
        <AnimatePresence>{selectedCourseDetail && <motion.div className="course-inspector" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}><span>COURSE FOCUS</span><strong>{selectedCourseDetail.name}</strong><p>{selectedCourseDetail.requires.length ? <>Requires: <b>{selectedCourseDetail.requires.join(" · ")}</b></> : "Foundation node — no listed prerequisite."}</p><button onClick={() => setSelectedCourse(null)} aria-label="Close course focus"><X size={16} /></button></motion.div>}</AnimatePresence>
      </section>

      <section id="outcomes" ref={outcomesRef} className="outcomes-section section-anchor light-reactive" aria-label="Portfolio outcomes" onPointerMove={handleStarMove} onPointerLeave={handleStarLeave}>
        <span className="pointer-hole" aria-hidden="true" />
        <div className="outcomes-intro"><p>PROGRESS, QUANTIFIED</p><h2>Built with<br /><em>measurable intent</em></h2></div>
        <div className="outcomes-grid">
          {outcomeMetrics.map((metric, index) => <article key={metric.label} className="outcome-card"><span>{String(index + 1).padStart(2, "0")}</span><strong>{metric.decimals ? outcomeValues[index].toFixed(metric.decimals) : Math.round(outcomeValues[index])}{metric.suffix}</strong><p>{metric.label}</p></article>)}
        </div>
      </section>

      <section id="contact" className="contact-section section-anchor star-reactive" data-section="05 / CONTACT" onPointerMove={handleStarMove} onPointerLeave={handleStarLeave}>
        <div className="contact-stroke" aria-hidden="true" />
        <span className="void-field" aria-hidden="true" />
        <span className="pointer-star" aria-hidden="true" />
        <h2>Start the<br /><em>next signal</em></h2>
        <p className="contact-copy">I am actively seeking <strong>2027 AI / SWE internships</strong> where thoughtful engineering, data, and practical problem-solving meet.</p>
        <a className="contact-email" href="mailto:jsakmad7@gmail.com"><Mail size={22} /> Open a working conversation <ArrowUpRight size={20} /></a>
        <a className="contact-address" href="mailto:jsakmad7@gmail.com">jsakmad7@gmail.com</a>
        <footer className="site-footer" aria-label="Portfolio contact links">
          <span>JSM / 2026</span>
          <div className="site-footer-links">
            <a href="mailto:JSakMad7@gmail.com"><Mail size={14} /> JSakMad7@gmail.com</a>
            <a href="https://github.com/JSakMad" target="_blank" rel="noreferrer"><Github size={14} /> GitHub</a>
            <a href="https://www.linkedin.com/in/JSakMad" target="_blank" rel="noreferrer"><Linkedin size={14} /> LinkedIn</a>
          </div>
          <a href="#top" onClick={(event) => { event.preventDefault(); scrollToId("top"); }}>Back to signal ↑</a>
        </footer>
      </section>

      <AnimatePresence>{selectedProject && <motion.div className="project-modal-layer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-labelledby="project-modal-title" onMouseDown={() => setSelectedProject(null)}><motion.article className={`project-modal tone-${selectedProject.palette}`} initial={{ opacity: 0, y: 26, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 14, scale: 0.98 }} transition={{ duration: 0.28 }} onMouseDown={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setSelectedProject(null)} aria-label="Close project details"><X /></button><div className="modal-image-placeholder"><img src={selectedProject.image} alt={`${selectedProject.title} project visual`} /></div><div className="modal-copy"><p className="eyebrow"><span /> {selectedProject.type}</p><h2 id="project-modal-title">{selectedProject.title}</h2><p>{selectedProject.detail}</p><div className="modal-tags">{selectedProject.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>{(selectedProject.repoUrl || selectedProject.liveUrl) && <div className="modal-links">{selectedProject.repoUrl && <a href={selectedProject.repoUrl} target="_blank" rel="noreferrer"><Github size={18} /> View Repository <ExternalLink size={14} /></a>}{selectedProject.liveUrl && <a href={selectedProject.liveUrl} target="_blank" rel="noreferrer"><ArrowUpRight size={18} /> Live Site <ExternalLink size={14} /></a>}</div>}</div></motion.article></motion.div>}</AnimatePresence>
    </main>
  );
}
