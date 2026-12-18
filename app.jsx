/* ============================================================
   Farman Ali — Portfolio 2026
   React + Framer Motion (loaded via import map — no build step)
   ============================================================ */

import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
    motion,
    AnimatePresence,
    useScroll,
    useSpring,
    useTransform,
    useMotionValue,
    useMotionValueEvent,
    useInView,
    animate,
    MotionConfig,
} from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];
const CAN_HOVER = typeof window !== "undefined" && window.matchMedia("(hover: fine)").matches;

/* ---------------- data (from the original repo) ---------------- */

const PROJECTS = [
    {
        cat: "Restaurant Website",
        title: "Foodies Restaurant & Cafe",
        desc: "A modern and responsive restaurant website featuring food menus, restaurant details and contact information.",
        img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80",
        live: "https://farmanburiro111.github.io/Foodies-Restaurant-Cafe/",
        code: "https://github.com/farmanburiro111/Foodies-Restaurant-Cafe",
        span: "span-4",
    },
    {
        cat: "School Management",
        title: "School Management System",
        desc: "A professional school management system designed to manage students, teachers, classes, attendance and school-related information.",
        img: "images.jpg",
        live: null,
        code: null,
        span: "span-2",
    },
    {
        cat: "Cybersecurity Platform",
        title: "CyberSafe Learning Platform",
        desc: "An interactive cybersecurity learning platform featuring security lessons, password checking, quizzes and online safety tips.",
        img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&q=80",
        live: "https://farmanburiro111.github.io/CyberSafe-Learning-Platform/",
        code: "https://github.com/farmanburiro111/CyberSafe-Learning-Platform",
        span: "span-2",
    },
    {
        cat: "Library Management System",
        title: "Smart Library Management System",
        desc: "A smart library management system designed to organize books and manage library records efficiently.",
        img: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1200&q=80",
        live: "https://farmanburiro111.github.io/-Smart-Library-Management-System/",
        code: "https://github.com/farmanburiro111/-Smart-Library-Management-System",
        span: "span-2",
    },
    {
        cat: "Online Quiz System",
        title: "QuizMaster Online Quiz System",
        desc: "An interactive online quiz platform featuring multiple-choice questions, instant results, scores and a user-friendly interface.",
        img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&q=80",
        live: "https://farmanburiro111.github.io/QuizMaster-Online-Quiz-System/",
        code: "https://github.com/farmanburiro111/QuizMaster-Online-Quiz-System",
        span: "span-2",
    },
    {
        cat: "Weather Website",
        title: "SkyCast Weather Website",
        desc: "A modern weather website showing current weather, temperature and forecasts for different cities.",
        img: "https://images.unsplash.com/photo-1592210454359-9043f067919b?w=1200&q=80",
        live: "https://farmanburiro111.github.io/SkyCast-Weather-Website/",
        code: "https://github.com/farmanburiro111/SkyCast-Weather-Website",
        span: "span-3",
    },
    {
        cat: "Algorithm Visualizer",
        title: "AlgoVision — Algorithm Visualizer",
        desc: "An interactive algorithm visualization platform featuring Sorting, Searching and Graph algorithms with animations to help students understand algorithms.",
        img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&q=80",
        live: "https://farmanburiro111.github.io/AlgoVision/",
        code: "https://github.com/farmanburiro111/AlgoVision",
        span: "span-3",
    },
];

const SKILLS = [
    { name: "HTML", pct: 95 },
    { name: "CSS", pct: 90 },
    { name: "JavaScript", pct: 85 },
    { name: "Responsive Design", pct: 90 },
    { name: "UI / UX", pct: 80 },
    { name: "Git & GitHub", pct: 75 },
    { name: "MySQL", pct: 80 },
    { name: "C# Programming", pct: 75 },
];

const SERVICES = [
    { title: "Web Development", desc: "Professional websites built using modern web technologies." },
    { title: "UI / UX Design", desc: "Clean and user-friendly interfaces designed for your audience." },
    { title: "Responsive Design", desc: "Websites that work beautifully on mobile, tablet and desktop." },
    { title: "Optimization", desc: "Fast and optimized websites for better performance." },
];

const MARQUEE_ITEMS = ["HTML", "CSS", "JavaScript", "Responsive Design", "UI/UX", "Git & GitHub", "MySQL", "C#"];

const SOCIALS = [
    { label: "GitHub", href: "https://github.com/farmanburiro111", icon: "github" },
    { label: "Instagram", href: "https://www.instagram.com/farmanburiro111/", icon: "instagram" },
    { label: "LinkedIn", href: "#", icon: "linkedin" },
];

const NAV_LINKS = [
    ["About", "#about"],
    ["Experience", "#experience"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Services", "#services"],
    ["Contact", "#contact"],
];

/* ---------------- icons ---------------- */

const I = {
    arrowUpRight: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 17L17 7" />
            <path d="M7 7h10v10" />
        </svg>
    ),
    arrowRight: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14" />
            <path d="M12 5l7 7-7 7" />
        </svg>
    ),
    arrowUp: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 19V5" />
            <path d="M5 12l7-7 7 7" />
        </svg>
    ),
    arrowDown: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 5v14" />
            <path d="M19 12l-7 7-7-7" />
        </svg>
    ),
    check: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6L9 17l-5-5" />
        </svg>
    ),
    menu: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M4 7h16" />
            <path d="M4 12h16" />
            <path d="M4 17h16" />
        </svg>
    ),
    x: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M18 6L6 18" />
            <path d="M6 6l12 12" />
        </svg>
    ),
    mail: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="4" width="20" height="16" rx="3" />
            <path d="m3 7 9 6 9-6" />
        </svg>
    ),
    phone: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
    ),
    pin: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
            <circle cx="12" cy="10" r="3" />
        </svg>
    ),
    copy: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="9" y="9" width="13" height="13" rx="2" />
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
    ),
    github: (
        <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.41-2.69 5.38-5.25 5.66.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .3.2.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
        </svg>
    ),
    instagram: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="2" width="20" height="20" rx="5" />
            <circle cx="12" cy="12" r="4.2" />
            <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" stroke="none" />
        </svg>
    ),
    linkedin: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
            <rect x="2" y="9" width="4" height="12" />
            <circle cx="4" cy="4" r="2" />
        </svg>
    ),
    facebook: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
    ),
};

function SocialIcon({ name }) {
    return I[name] || null;
}

/* ---------------- motion helpers ---------------- */

function Magnetic({ children, strength = 0.32, className }) {
    const ref = useRef(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const sx = useSpring(x, { stiffness: 180, damping: 16, mass: 0.2 });
    const sy = useSpring(y, { stiffness: 180, damping: 16, mass: 0.2 });

    const onMove = (e) => {
        if (!CAN_HOVER || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const onLeave = () => { x.set(0); y.set(0); };

    return (
        <motion.div
            ref={ref}
            className={className}
            onMouseMove={onMove}
            onMouseLeave={onLeave}
            style={{ x: sx, y: sy, display: "inline-flex" }}
        >
            {children}
        </motion.div>
    );
}

function Tilt({ children, className, max = 7 }) {
    const ref = useRef(null);
    const rx = useMotionValue(0);
    const ry = useMotionValue(0);
    const srx = useSpring(rx, { stiffness: 140, damping: 18, mass: 0.4 });
    const sry = useSpring(ry, { stiffness: 140, damping: 18, mass: 0.4 });

    const onMove = (e) => {
        if (!CAN_HOVER || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        ry.set(px * max * 2);
        rx.set(-py * max * 2);
    };
    const onLeave = () => { rx.set(0); ry.set(0); };

    if (!CAN_HOVER) return <div className={className}>{children}</div>;

    return (
        <motion.div
            ref={ref}
            className={className}
            onMouseMove={onMove}
            onMouseLeave={onLeave}
            style={{ rotateX: srx, rotateY: sry, transformPerspective: 900 }}
        >
            {children}
        </motion.div>
    );
}

function Reveal({ children, delay = 0, y = 40, className }) {
    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.9, delay, ease: EASE }}
        >
            {children}
        </motion.div>
    );
}

function WordReveal({ text, delay = 0, className }) {
    const words = text.split(" ");
    return (
        <span className={className}>
            {words.map((w, i) => (
                <span className="rw-word" key={i}>
                    <motion.span
                        className="rw-inner"
                        initial={{ y: "115%" }}
                        whileInView={{ y: "0%" }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ duration: 0.75, delay: delay + i * 0.055, ease: EASE }}
                    >
                        {w}
                    </motion.span>
                </span>
            ))}
        </span>
    );
}

function Counter({ to, suffix = "", duration = 1.6 }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-40px" });
    const [val, setVal] = useState(0);

    useEffect(() => {
        if (!inView) return;
        const controls = animate(0, to, {
            duration,
            ease: EASE,
            onUpdate: (v) => setVal(Math.round(v)),
        });
        return () => controls.stop();
    }, [inView, to]);

    return <span ref={ref}>{val}{suffix}</span>;
}

/* ---------------- chrome (progress, cursor, preloader) ---------------- */

function ScrollProgress() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 110, damping: 28, restDelta: 0.001 });
    return <motion.div className="scroll-progress" style={{ scaleX }} />;
}

function CursorGlow() {
    const x = useMotionValue(-600);
    const y = useMotionValue(-600);
    const sx = useSpring(x, { stiffness: 55, damping: 18, mass: 0.6 });
    const sy = useSpring(y, { stiffness: 55, damping: 18, mass: 0.6 });

    useEffect(() => {
        const move = (e) => { x.set(e.clientX); y.set(e.clientY); };
        window.addEventListener("mousemove", move);
        return () => window.removeEventListener("mousemove", move);
    }, [x, y]);

    return <motion.div className="cursor-glow" style={{ x: sx, y: sy }} aria-hidden="true" />;
}

function Preloader() {
    const [done, setDone] = useState(false);

    useEffect(() => {
        const t1 = setTimeout(() => setDone(true), 1100);
        const safety = setTimeout(() => setDone(true), 3200);
        return () => { clearTimeout(t1); clearTimeout(safety); };
    }, []);

    return (
        <AnimatePresence>
            {!done && (
                <motion.div
                    className="preloader"
                    exit={{ y: "-100%" }}
                    transition={{ duration: 0.7, ease: EASE }}
                >
                    <div className="preloader-logo">its_Farmi<span className="dot">.</span></div>
                    <div className="preloader-bar"><span /></div>
                    <div className="preloader-tag">portfolio · 2026</div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

/* ---------------- navbar ---------------- */

function Navbar({ active }) {
    const { scrollY } = useScroll();
    const [hidden, setHidden] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);

    useMotionValueEvent(scrollY, "change", (y) => {
        const prev = scrollY.getPrevious() || 0;
        setHidden(y > prev && y > 150 && !open);
        setScrolled(y > 30);
    });

    useEffect(() => {
        document.body.style.overflow = open ? "hidden" : "";
        return () => { document.body.style.overflow = ""; };
    }, [open]);

    return (
        <React.Fragment>
            <motion.nav
                className={"nav" + (scrolled ? " scrolled" : "")}
                animate={{ y: hidden ? "-130%" : "0%" }}
                transition={{ duration: 0.45, ease: EASE }}
            >
                <div className="nav-pill">
                    <a href="#home" className="logo">its_Farmi<span className="dot">.</span></a>
                    <ul className="nav-links">
                        {NAV_LINKS.map(([label, href]) => (
                            <li key={href}>
                                <a href={href} className={active === href.slice(1) ? "active" : ""}>{label}</a>
                            </li>
                        ))}
                    </ul>
                    <Magnetic strength={0.25}>
                        <a href="#contact" className="nav-cta">Let's Talk {I.arrowUpRight}</a>
                    </Magnetic>
                    <button className="menu-btn" aria-label="Open menu" onClick={() => setOpen(true)}>{I.menu}</button>
                </div>
            </motion.nav>

            <AnimatePresence>
                {open && (
                    <motion.div
                        className="mobile-menu"
                        initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
                        animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
                        exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
                        transition={{ duration: 0.55, ease: EASE }}
                    >
                        <button className="mm-close" aria-label="Close menu" onClick={() => setOpen(false)}>{I.x}</button>
                        {[["Home", "#home"], ...NAV_LINKS].map(([label, href], i) => (
                            <motion.a
                                key={href}
                                href={href}
                                className="mm-link"
                                onClick={() => setOpen(false)}
                                initial={{ opacity: 0, y: 26 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.12 + i * 0.06, duration: 0.55, ease: EASE }}
                            >
                                <span className="mm-index">0{i + 1}</span>
                                {label}
                            </motion.a>
                        ))}
                        <motion.div
                            className="mm-socials"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.55 }}
                        >
                            {SOCIALS.map((s) => (
                                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="social-btn">
                                    <SocialIcon name={s.icon} />
                                </a>
                            ))}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </React.Fragment>
    );
}

/* ---------------- hero ---------------- */

function Hero() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const yImg = useTransform(scrollYProgress, [0, 1], [0, 90]);
    const yText = useTransform(scrollYProgress, [0, 1], [0, 50]);
    const opacityText = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

    const stagger = {
        hidden: {},
        show: { transition: { staggerChildren: 0.09, delayChildren: 1.25 } },
    };
    const item = {
        hidden: { opacity: 0, y: 42 },
        show: { opacity: 1, y: 0, transition: { duration: 0.95, ease: EASE } },
    };

    return (
        <section className="hero" id="home" ref={ref}>
            <div className="hero-bg">
                <div className="hero-grid-bg" />
                <div className="blob blob-lime" />
                <div className="blob blob-violet" />
            </div>

            <div className="container hero-inner">
                <motion.div variants={stagger} initial="hidden" animate="show" style={{ y: yText, opacity: opacityText }}>
                    <motion.div variants={item} className="avail-pill">
                        <span className="avail-dot" />
                        Available for freelance work
                    </motion.div>

                    <motion.p variants={item} className="hero-name">— Hello, I'm Farman Ali</motion.p>

                    <motion.h1 variants={item} className="hero-title">
                        Frontend
                        <br />
                        Developer<span className="hero-star">✦</span>
                        <br />
                        <span className="serif">& UI Designer</span>
                    </motion.h1>

                    <motion.p variants={item} className="hero-desc">
                        I create clean, modern and responsive websites that help
                        businesses and personal brands build a strong presence online.
                    </motion.p>

                    <motion.div variants={item} className="hero-actions">
                        <Magnetic>
                            <a href="#projects" className="btn btn-primary">
                                View my work {I.arrowUpRight}
                            </a>
                        </Magnetic>
                        <Magnetic>
                            <a href="#contact" className="btn btn-ghost">Let's talk</a>
                        </Magnetic>
                    </motion.div>

                    <motion.div variants={item} className="socials">
                        {SOCIALS.map((s) => (
                            <Magnetic key={s.label} strength={0.4}>
                                <a href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="social-btn">
                                    <SocialIcon name={s.icon} />
                                </a>
                            </Magnetic>
                        ))}
                    </motion.div>
                </motion.div>

                <motion.div
                    className="hero-visual"
                    initial={{ opacity: 0, scale: 0.92, y: 40 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 1.1, delay: 1.5, ease: EASE }}
                >
                    <motion.div className="portrait-frame" style={{ y: yImg }}>
                        <img src="IMG_9555.JPG" alt="Farman Ali — profile photo" />
                    </motion.div>
                    <div className="ring-deco" />

                    <div className="float-chip chip-a">
                        <strong><Counter to={20} /><em>+</em></strong>
                        <small>Projects Completed</small>
                    </div>
                    <div className="float-chip chip-b">
                        <strong><Counter to={2} /><em>+</em></strong>
                        <small>Years Experience</small>
                    </div>

                    <div className="rot-badge" aria-hidden="true">
                        <svg viewBox="0 0 100 100">
                            <defs>
                                <path id="badge-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
                            </defs>
                            <text><textPath href="#badge-circle">OPEN TO WORK ✦ LET'S TALK ✦</textPath></text>
                        </svg>
                        <div className="rot-core"><span>{I.arrowDown}</span></div>
                    </div>
                </motion.div>
            </div>

            <div className="hero-scroll-hint">scroll</div>
        </section>
    );
}

/* ---------------- marquee ---------------- */

function Marquee() {
    const row = (hidden) => (
        <React.Fragment key={hidden ? "b" : "a"}>
            {MARQUEE_ITEMS.map((m) => (
                <span className="marquee-item" key={m} aria-hidden={hidden ? "true" : undefined}>
                    {m}<span className="star">✦</span>
                </span>
            ))}
        </React.Fragment>
    );
    return (
        <div className="marquee">
            <div className="marquee-track">
                {row(false)}
                {row(true)}
            </div>
        </div>
    );
}

/* ---------------- section head ---------------- */

function SectionHead({ index, total, label, children, sub }) {
    return (
        <div className="sec-head">
            <div className="sec-label-row">
                <span>{index} — {label}</span>
                <span className="sec-count">/{total}</span>
            </div>
            <h2 className="sec-title">{children}</h2>
            {sub && <p className="sec-sub">{sub}</p>}
        </div>
    );
}

/* ---------------- about ---------------- */

function About() {
    const bio = [
        "I'm a frontend developer who enjoys building professional websites with clean code and attractive designs.",
        "I focus on responsive layouts, smooth user experiences and modern web technologies.",
    ];
    const list = [
        "Clean & professional design",
        "Fully responsive websites",
        "Fast loading performance",
        "Modern HTML, CSS & JavaScript",
    ];
    const stats = [
        { to: 20, suffix: "+", label: "Projects Completed" },
        { to: 15, suffix: "+", label: "Happy Clients" },
        { to: 2, suffix: "+", label: "Years Experience" },
        { to: 100, suffix: "%", label: "Dedication" },
    ];

    return (
        <section className="section" id="about">
            <div className="container">
                <SectionHead index="01" total="06" label="ABOUT ME">
                    <WordReveal text="A little" /> <span className="serif"><WordReveal text="about me" /></span>
                </SectionHead>

                <div className="about-grid">
                    <Reveal className="card bio-card">
                        <h3 className="bio-title">
                            I turn ideas into{" "}
                            <span className="serif">modern digital experiences.</span>
                        </h3>
                        {bio.map((p, i) => <p key={i}>{p}</p>)}
                        <ul className="bio-list">
                            {list.map((li) => (
                                <li key={li}>
                                    <span className="check">{I.check}</span>
                                    {li}
                                </li>
                            ))}
                        </ul>
                        <Magnetic strength={0.25}>
                            <a href="#contact" className="btn btn-primary">Hire me {I.arrowUpRight}</a>
                        </Magnetic>
                    </Reveal>

                    <div className="side-stack">
                        <Reveal className="card now-card" delay={0.12}>
                            <span className="now-label">Currently</span>
                            <div className="now-role">Front-End Intern @ <span>LogicFast</span></div>
                            <p>
                                Selected for a 12-week online, work-based internship —
                                developing front-end skills through practical tasks,
                                project work and feedback.
                            </p>
                            <div className="now-tags">
                                <span className="tag tag-accent">Dec 2026 — Present</span>
                                <span className="tag">HTML</span>
                                <span className="tag">CSS</span>
                                <span className="tag">JavaScript</span>
                            </div>
                        </Reveal>

                        <div className="stats-grid">
                            {stats.map((s, i) => (
                                <Reveal key={s.label} className="stat-card" delay={0.1 + i * 0.07}>
                                    <span className="stat-value">
                                        <Counter to={s.to} /><em>{s.suffix}</em>
                                    </span>
                                    <span className="stat-label">{s.label}</span>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

/* ---------------- experience ---------------- */

function Experience() {
    const lineRef = useRef(null);
    const inView = useInView(lineRef, { once: true, margin: "-80px" });

    return (
        <section className="section section-alt" id="experience">
            <div className="container">
                <SectionHead index="02" total="06" label="MY EXPERIENCE" sub="Learning and building through practical work.">
                    <WordReveal text="Internship" /> <span className="serif"><WordReveal text="experience" /></span>
                </SectionHead>

                <div className="xp-wrap" ref={lineRef}>
                    <div className="xp-line">
                        <motion.span
                            className="xp-line-fill"
                            initial={{ scaleY: 0 }}
                            animate={inView ? { scaleY: 1 } : {}}
                            transition={{ duration: 1.4, ease: EASE, delay: 0.3 }}
                        />
                    </div>
                    <span className="xp-dot" />

                    <Reveal className="card xp-card">
                        <div className="xp-meta">
                            <span className="tag tag-accent">Dec 2026 — Present</span>
                            <span className="tag">12-week program</span>
                            <span className="tag">Remote</span>
                        </div>
                        <div className="xp-head">
                            <h3 className="xp-role">Front-End Web Development Intern</h3>
                            <span className="xp-company">LogicFast</span>
                        </div>
                        <p>
                            Selected for a 12-week online, work-based internship —
                            developing front-end skills through practical tasks,
                            project work and feedback.
                        </p>
                        <p>
                            Building real projects with modern web technologies while
                            learning professional workflows and collaboration.
                        </p>
                        <div className="xp-tech-label">Technologies</div>
                        <div className="now-tags">
                            <span className="tag">HTML</span>
                            <span className="tag">CSS</span>
                            <span className="tag">JavaScript</span>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}

/* ---------------- skills ---------------- */

function SkillBar({ name, pct, index }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-40px" });

    return (
        <div className="skill" ref={ref}>
            <div className="skill-head">
                <span className="skill-name">{name}</span>
                <span className="skill-pct"><Counter to={pct} suffix="%" /></span>
            </div>
            <div className="skill-track">
                <motion.div
                    className="skill-fill"
                    initial={{ width: "0%" }}
                    animate={inView ? { width: pct + "%" } : {}}
                    transition={{ duration: 1.3, delay: 0.15 + index * 0.06, ease: EASE }}
                />
            </div>
        </div>
    );
}

function Skills() {
    return (
        <section className="section" id="skills">
            <div className="container">
                <SectionHead index="03" total="06" label="MY SKILLS" sub="Technologies and skills I use every day.">
                    <WordReveal text="My" /> <span className="serif"><WordReveal text="expertise" /></span>
                </SectionHead>

                <div className="skills-grid">
                    {SKILLS.map((s, i) => (
                        <SkillBar key={s.name} name={s.name} pct={s.pct} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ---------------- projects ---------------- */

function ProjectCard({ p, index }) {
    return (
        <Reveal className={"project-card " + p.span} delay={(index % 3) * 0.1} y={54}>
            <Tilt className="project-tilt" max={5}>
                <a className="project-media" href={p.live || "#projects"} target="_blank" rel="noreferrer" aria-label={p.title}>
                    <img src={p.img} alt={p.title} loading="lazy" />
                    {p.live ? <span className="project-open">{I.arrowUpRight}</span> : <span className="project-soon">No public demo</span>}
                </a>
                <div className="project-body">
                    <span className="project-cat">{p.cat}</span>
                    <h3 className="project-title">{p.title}</h3>
                    <p className="project-desc">{p.desc}</p>
                    <div className="project-links">
                        {p.live && (
                            <a className="plink" href={p.live} target="_blank" rel="noreferrer">
                                Live demo {I.arrowUpRight}
                            </a>
                        )}
                        {p.code && (
                            <a className="plink ghost" href={p.code} target="_blank" rel="noreferrer">
                                {I.github} GitHub
                            </a>
                        )}
                    </div>
                </div>
            </Tilt>
        </Reveal>
    );
}

function Projects() {
    return (
        <section className="section section-alt" id="projects">
            <div className="container">
                <SectionHead index="04" total="06" label="MY WORK" sub="Some of my recent projects.">
                    <WordReveal text="Selected" /> <span className="serif"><WordReveal text="work" /></span>
                </SectionHead>

                <div className="projects-grid">
                    {PROJECTS.map((p, i) => (
                        <ProjectCard key={p.title} p={p} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ---------------- services ---------------- */

function Services() {
    return (
        <section className="section" id="services">
            <div className="container">
                <SectionHead index="05" total="06" label="SERVICES" sub="Professional services for your next project.">
                    <WordReveal text="What" /> <span className="serif"><WordReveal text="I do" /></span>
                </SectionHead>

                <div>
                    {SERVICES.map((s, i) => (
                        <Reveal key={s.title} delay={i * 0.07} y={30}>
                            <div className="service-row">
                                <span className="service-index">/{"0" + (i + 1)}</span>
                                <h3 className="service-title">{s.title}</h3>
                                <p className="service-desc">{s.desc}</p>
                                <span className="service-arrow">{I.arrowUpRight}</span>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ---------------- contact ---------------- */

function Contact() {
    const [sent, setSent] = useState(false);
    const [copied, setCopied] = useState(false);

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText("itsfarmi05@gmail.com");
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
        } catch (e) { /* clipboard unavailable */ }
    };

    return (
        <section className="section section-alt" id="contact">
            <div className="container">
                <SectionHead index="06" total="06" label="CONTACT" sub="Have a project in mind? Send me a message.">
                    <WordReveal text="Let's work" /> <span className="serif"><WordReveal text="together" /></span>
                </SectionHead>

                <div className="contact-grid">
                    <div>
                        <Reveal>
                            <h3 className="sec-title">
                                Let's build something{" "}
                                <span className="serif">amazing.</span>
                            </h3>
                        </Reveal>
                        <Reveal delay={0.1}>
                            <p className="contact-lede">
                                I'm available for freelance projects, collaborations
                                and new opportunities.
                            </p>
                        </Reveal>

                        <Reveal delay={0.16}>
                            <div className="contact-item">
                                <span className="ci-icon">{I.mail}</span>
                                <div>
                                    <div className="ci-label">Email</div>
                                    <div className="ci-value">itsfarmi05@gmail.com</div>
                                </div>
                                <button
                                    className={"copy-btn" + (copied ? " copied" : "")}
                                    onClick={copyEmail}
                                    aria-label="Copy email address"
                                >
                                    {copied ? I.check : I.copy}
                                </button>
                            </div>
                        </Reveal>

                        <Reveal delay={0.22}>
                            <div className="contact-item">
                                <span className="ci-icon">{I.phone}</span>
                                <div>
                                    <div className="ci-label">Phone</div>
                                    <div className="ci-value">+92 3111356212</div>
                                </div>
                            </div>
                        </Reveal>

                        <Reveal delay={0.28}>
                            <div className="contact-item">
                                <span className="ci-icon">{I.pin}</span>
                                <div>
                                    <div className="ci-label">Location</div>
                                    <div className="ci-value">Pakistan</div>
                                </div>
                            </div>
                        </Reveal>

                        <Reveal delay={0.34}>
                            <div className="socials" style={{ marginTop: 26 }}>
                                {SOCIALS.map((s) => (
                                    <Magnetic key={s.label} strength={0.4}>
                                        <a href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="social-btn">
                                            <SocialIcon name={s.icon} />
                                        </a>
                                    </Magnetic>
                                ))}
                            </div>
                        </Reveal>
                    </div>

                    <Reveal delay={0.15} className="card contact-form-card">
                        <AnimatePresence mode="wait">
                            {sent ? (
                                <motion.div
                                    key="ok"
                                    className="form-success"
                                    initial={{ opacity: 0, scale: 0.94 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.45, ease: EASE }}
                                >
                                    <span className="fs-icon">{I.check}</span>
                                    <h4>Thank you!</h4>
                                    <p>Your message has been received. I'll get back to you soon.</p>
                                    <button className="btn btn-ghost" onClick={() => setSent(false)}>
                                        Send another message
                                    </button>
                                </motion.div>
                            ) : (
                                <motion.form
                                    key="form"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0, y: -14 }}
                                    transition={{ duration: 0.4 }}
                                    onSubmit={(e) => { e.preventDefault(); setSent(true); }}
                                >
                                    <div className="form-grid">
                                        <div className="field">
                                            <label htmlFor="c-name">Your name</label>
                                            <input id="c-name" type="text" placeholder="John Doe" required />
                                        </div>
                                        <div className="field">
                                            <label htmlFor="c-email">Your email</label>
                                            <input id="c-email" type="email" placeholder="john@example.com" required />
                                        </div>
                                        <div className="field full">
                                            <label htmlFor="c-subject">Subject</label>
                                            <input id="c-subject" type="text" placeholder="Project inquiry" required />
                                        </div>
                                        <div className="field full">
                                            <label htmlFor="c-message">Message</label>
                                            <textarea id="c-message" placeholder="Tell me about your project…" required />
                                        </div>
                                    </div>
                                    <Magnetic className="form-submit" strength={0.18}>
                                        <button type="submit" className="btn btn-primary">
                                            Send message {I.arrowRight}
                                        </button>
                                    </Magnetic>
                                </motion.form>
                            )}
                        </AnimatePresence>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}

/* ---------------- footer ---------------- */

function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <Reveal>
                    <div className="footer-giant">FARMAN<span className="star">✦</span></div>
                </Reveal>

                <div className="footer-row">
                    <div className="footer-id">
                        <a href="#home" className="logo">its_Farmi<span className="dot">.</span></a>
                        <p>Frontend Developer & UI Designer</p>
                    </div>

                    <div className="footer-socials">
                        <a href="https://github.com/farmanburiro111" target="_blank" rel="noreferrer" aria-label="GitHub" className="social-btn"><SocialIcon name="github" /></a>
                        <a href="https://www.instagram.com/farmanburiro111/" target="_blank" rel="noreferrer" aria-label="Instagram" className="social-btn"><SocialIcon name="instagram" /></a>
                        <a href="#" aria-label="LinkedIn" className="social-btn"><SocialIcon name="linkedin" /></a>
                        <a href="#" aria-label="Facebook" className="social-btn"><SocialIcon name="facebook" /></a>
                    </div>

                    <Magnetic strength={0.35}>
                        <a href="#home" className="to-top" aria-label="Back to top">{I.arrowUp}</a>
                    </Magnetic>
                </div>

                <div className="footer-legal">
                    <span>© 2026 Farman. All Rights Reserved.</span>
                    <span>Designed & built with React + Framer Motion</span>
                </div>
            </div>
        </footer>
    );
}

/* ---------------- app ---------------- */

function App() {
    const [active, setActive] = useState("home");

    useEffect(() => {
        const ids = ["home", "about", "experience", "skills", "projects", "services", "contact"];
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((en) => {
                    if (en.isIntersecting) setActive(en.target.id);
                });
            },
            { rootMargin: "-42% 0px -52% 0px" }
        );
        ids.forEach((id) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });
        return () => observer.disconnect();
    }, []);

    return (
        <MotionConfig reducedMotion="user">
            <Preloader />
            <ScrollProgress />
            <CursorGlow />
            <Navbar active={active} />
            <main>
                <Hero />
                <Marquee />
                <About />
                <Experience />
                <Skills />
                <Projects />
                <Services />
                <Contact />
            </main>
            <Footer />
        </MotionConfig>
    );
}

createRoot(document.getElementById("root")).render(<App />);
