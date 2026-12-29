"use client";

import { useEffect } from "react";
import {
  animate,
  inView,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Star,
  Terminal,
  Server,
  Database,
  ShieldCheck,
  Workflow,
  HardDrive,
} from "lucide-react";

const chapters = [
  {
    number: "01",
    title: "The beginning",
    description:
      "A new environment, unfamiliar responsibilities, and three months of learning through experience.",
    tag: "THE OPENING CHAPTER",
    href: "#beginning",
  },
  {
    number: "02",
    title: "The people",
    description:
      "The mentors, colleagues, and fellow interns who made the journey meaningful.",
    tag: "THE HUMAN SIDE",
    href: "#people",
  },
  {
    number: "03",
    title: "The technical journal",
    description:
      "Linux, servers, networking, automation, databases, virtualization, and application support.",
    tag: "WORK & LEARNING",
    href: "#work",
  },
  {
    number: "04",
    title: "The memories",
    description:
      "A collection of photographs, moments, and experiences worth remembering.",
    tag: "THE PHOTO ALBUM",
    href: "#memories",
  },
];

const people = [
  {
    name: "Iqbal Ahmed Fakhrul Hasan Sir",
    role: "Founder & CEO",
    image: "/images/people/CEO.JPEG",
    description:
      "A memorable personality whose professional advice, encouragement, and perspective made an impression on me.",
  },
  {
    name: "Farah Zebin Apu",
    role: "A kind and supportive presence",
    image: "/images/people/Farahmam.jpeg",
    description:
      "Her kindness, encouragement, and positive attitude made the workplace experience even more welcoming.",
  },
  {
    name: "Fellow Interns",
    role: "Software · System · Business Analyst",
    image: "/images/people/All_interns.jpeg",
    description:
      "Different teams, shared experiences, conversations, and memories throughout the internship.",
  },
];

const technicalWork = [
  {
    number: "01",
    title: "Linux System Administration",
    category: "SERVER MANAGEMENT",
    description:
      "Worked with Rocky Linux and Ubuntu environments. Explored user and group management, file permissions, system services, logs, firewalld, SSH, and basic server administration.",
    image: "/images/technical/Rocky Linux System Information.png",
    alt: "Rocky Linux system information",
    icon: Terminal,
  },
  {
    number: "02",
    title: "Nginx & Web Services",
    category: "WEB SERVER · REVERSE PROXY",
    description:
      "Configured and explored Nginx web services, reverse proxy, SSL, HTTPS redirection, and service status monitoring.",
    image: "/images/technical/Nginx Service Status.png",
    alt: "Nginx service status",
    icon: Server,
  },
  {
    number: "03",
    title: "Jenkins CI/CD",
    category: "AUTOMATION · PIPELINES",
    description:
      "Created Jenkins CI/CD pipelines and explored automated build and deployment workflows as part of infrastructure automation practice.",
    image: "/images/technical/Jenkins Homepage.png",
    alt: "Jenkins homepage and CI/CD dashboard",
    icon: Workflow,
  },
  {
    number: "04",
    title: "Database Backup & Restoration",
    category: "DATABASE OPERATIONS",
    description:
      "Practised database backup, dump generation, restoration, and migration workflows involving PostgreSQL and MySQL/MariaDB environments.",
    image: "/images/technical/Database Backup and Dump Operation.png",
    alt: "Database backup and dump operation",
    icon: Database,
  },
  {
    number: "05",
    title: "Production SQL Queries",
    category: "DATABASE · TROUBLESHOOTING",
    description:
      "Worked with SQL queries for application-related data inspection and troubleshooting, while learning to approach production-level database tasks carefully.",
    image: "/images/technical/Instruction for make Production Level Query.png",
    alt: "Instructions for production-level SQL query",
    icon: Database,
  },
  {
    number: "06",
    title: "PrismERP Application Support",
    category: "ERP · QA TESTING",
    description:
      "Explored PrismERP application workflows and the Employee Management module in a QA testing environment, including the Voucher Interface.",
    image:
      "/images/technical/PrismERP Employee Management Module – Voucher Interface (QA Testing Environment).png",
    alt: "PrismERP Employee Management Voucher Interface in QA",
    icon: HardDrive,
  },
  {
    number: "07",
    title: "Web Application Security Testing",
    category: "APPLICATION SECURITY",
    description:
      "Used Burp Suite Professional in a testing environment to explore web application security assessment, crawling, and audit results.",
    image:
      "/images/technical/Burp Suite Professional Dashboard Showing Crawl and Audit Results.png",
    alt: "Burp Suite Professional crawl and audit dashboard",
    icon: ShieldCheck,
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

function Motion() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const cleanups: (() => void)[] = [];
    const all = (selector: string) =>
      Array.from(document.querySelectorAll<HTMLElement>(selector));

    if (!reduceMotion) {
      document.documentElement.classList.add("scroll-smooth");
      cleanups.push(() =>
        document.documentElement.classList.remove("scroll-smooth")
      );
    }

    // Close the mobile menu after choosing a link
    const menu = document.querySelector<HTMLDetailsElement>("header details");
    const closeMenu = (e: Event) => {
      if ((e.target as HTMLElement).closest("a")) menu?.removeAttribute("open");
    };
    menu?.addEventListener("click", closeMenu);
    cleanups.push(() => menu?.removeEventListener("click", closeMenu));

    // Highlight the current section in the nav
    const links = all('header nav a[href^="#"]');
    all("main section[id]").forEach((section) => {
      cleanups.push(
        inView(
          section,
          () => {
            links.forEach((link) =>
              link.classList.toggle(
                "text-[#a36e45]",
                link.getAttribute("href") === `#${section.id}`
              )
            );
            return () => {};
          },
          { margin: "-45% 0px -50% 0px" }
        )
      );
    });

    if (!reduceMotion) {
      const rise = { opacity: [0, 1], y: [32, 0] };

      // Opening sequence for the cover
      all("main > section:first-of-type .relative.z-10 > *").forEach((el, i) => {
        animate(el, rise, { duration: 0.9, delay: i * 0.14, ease: EASE });
      });

      // Reveal content as it scrolls into view
      const targets = all(
        "main h2, #closing p, main figure, main article, #beginning a"
      );
      targets.forEach((el) => {
        if (el.getBoundingClientRect().top <= window.innerHeight) return;
        el.style.opacity = "0";
        const column = Array.from(el.parentElement?.children ?? []).indexOf(el);
        cleanups.push(
          inView(
            el,
            () => {
              animate(el, rise, {
                duration: 0.8,
                delay: (column % 3) * 0.1,
                ease: EASE,
              });
            },
            { amount: 0.12 }
          )
        );
      });
      cleanups.push(() => targets.forEach((el) => (el.style.opacity = "")));
    }

    return () => cleanups.forEach((fn) => fn());
  }, [reduceMotion]);

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-[#a36e45]"
    />
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mono text-[10px] uppercase tracking-[.22em] text-[#9b704e]">
      {children}
    </p>
  );
}

export default function Home() {
  return (
    <main className="overflow-clip bg-[#eeeae1] text-[#25241f]">
      <Motion />

      {/* HEADER */}
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-black/15 bg-[#eeeae1]/90 px-5 py-5 backdrop-blur-md md:px-12">
        <a href="#" className="serif text-xl tracking-tight">
          The Internship Journal
          <span className="text-[#a36e45]">.</span>
        </a>

        <nav className="hidden items-center gap-8 mono text-[10px] uppercase tracking-[.16em] md:flex">
          <a href="#story" className="transition hover:text-[#a36e45]">
            The story
          </a>
          <a href="#people" className="transition hover:text-[#a36e45]">
            People
          </a>
          <a href="#work" className="transition hover:text-[#a36e45]">
            Technical journal
          </a>
          <a href="#memories" className="transition hover:text-[#a36e45]">
            Memories
          </a>
        </nav>

        <details className="relative md:hidden">
          <summary className="flex cursor-pointer list-none items-center gap-2 mono text-[10px] uppercase tracking-widest">
            Menu <span>+</span>
          </summary>
          <nav className="absolute right-0 top-9 z-50 flex w-52 flex-col gap-5 border border-black/10 bg-[#eeeae1] p-6 shadow-xl mono text-[10px] uppercase tracking-widest">
            <a href="#story">The story</a>
            <a href="#people">People</a>
            <a href="#work">Technical journal</a>
            <a href="#memories">Memories</a>
            <a href="#closing">The closing</a>
          </nav>
        </details>
      </header>

      {/* HERO COVER */}
      <section className="relative flex min-h-[720px] items-end overflow-hidden bg-[#292720] px-6 pb-14 pt-28 text-[#f2eee6] md:min-h-[850px] md:px-16 md:pb-20">
        <img
          src="/images/office/office.jpeg"
          alt="The office where my internship journey began"
          className="absolute inset-0 h-full w-full object-cover opacity-45"
          fetchPriority="high"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#171713] via-[#171713]/45 to-black/20" />
        <div className="grain absolute inset-0 opacity-30" />

        <div className="relative z-10 max-w-5xl">
          <div className="mb-8 flex items-center gap-3">
            <span className="h-px w-10 bg-[#c29a78]" />
            <Eyebrow>AN INTERNSHIP JOURNAL · 2026</Eyebrow>
          </div>

          <p className="mono mb-4 text-[11px] tracking-[.24em] text-[#d3b79d]">
            SYSTEM ENGINEER INTERN · DIVINE IT LIMITED
          </p>

          <h1 className="serif max-w-5xl text-[clamp(4rem,11vw,10rem)] leading-[.82] tracking-[-.065em]">
            Three months.
            <br />
            <span className="italic text-[#d4b99e]">Countless</span>
            <br />
            memories.
          </h1>

          <div className="mt-10 flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
            <p className="max-w-md text-sm leading-7 text-white/75 md:text-base">
              A personal archive of the work I explored, the people I met,
              the lessons I learned, and the little moments that made these
              three months worth remembering.
            </p>

            <a
              href="#story"
              className="inline-flex w-fit items-center gap-3 border border-white/40 px-5 py-4 mono text-[10px] uppercase tracking-[.16em] transition hover:bg-[#eeeae1] hover:text-[#171713]"
            >
              Turn the page <ArrowDown size={14} />
            </a>
          </div>
        </div>

        <div className="absolute right-6 top-8 hidden mono text-[9px] tracking-[.2em] text-white/60 md:block [writing-mode:vertical-rl]">
          A PERSONAL ARCHIVE OF WORK & MEMORY
        </div>

        <div className="absolute bottom-7 right-7 hidden mono text-[9px] tracking-[.18em] text-white/50 md:block">
          OCTOBER — DECEMBER 2026
        </div>
      </section>

      {/* EDITOR'S NOTE */}
      <section
        id="story"
        className="grid scroll-mt-16 gap-12 px-6 py-24 md:grid-cols-[.8fr_1.2fr] md:px-16 md:py-32"
      >
        <div>
          <Eyebrow>EDITOR&apos;S NOTE · 001</Eyebrow>
          <h2 className="serif mt-5 text-5xl leading-[1.02] tracking-tight md:text-7xl">
            A chapter of
            <br />
            <i>becoming.</i>
          </h2>
        </div>

        <div className="max-w-2xl self-end">
          <p className="text-lg leading-8 text-[#45443d]">
            I started this internship with curiosity and a lot to learn.
            Over three months at Divine IT Limited, I got the opportunity
            to explore Linux server environments, networking, web services,
            automation, databases, virtualization, and ERP application support.
          </p>

          <p className="mt-5 text-base leading-8 text-[#77766e]">
            Not every lesson came from a task. Some came from troubleshooting,
            reading documentation, asking questions, observing experienced
            people, and learning independently whenever I had the opportunity.
            This journal brings together those technical experiences and
            the memories I want to carry forward.
          </p>

          <div className="mt-9 grid grid-cols-2 gap-6 border-t border-black/15 pt-6 md:grid-cols-3">
            <div>
              <p className="mono text-[9px] tracking-widest text-[#9b704e]">
                ROLE
              </p>
              <p className="mt-2 text-sm">System Engineer Intern</p>
            </div>

            <div>
              <p className="mono text-[9px] tracking-widest text-[#9b704e]">
                ORGANIZATION
              </p>
              <p className="mt-2 text-sm">Divine IT Limited</p>
            </div>

            <div>
              <p className="mono text-[9px] tracking-widest text-[#9b704e]">
                DURATION
              </p>
              <p className="mt-2 text-sm">October – December 2026</p>
            </div>
          </div>
        </div>
      </section>

      {/* OFFICE & WORKSPACE */}
      <section className="bg-[#ded8cd] px-6 py-20 md:px-16 md:py-28">
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <Eyebrow>CHAPTER 01 · A NEW ENVIRONMENT</Eyebrow>
            <h2 className="serif mt-4 text-5xl md:text-7xl">
              A place to learn.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-[#77766e]">
            Every new chapter begins somewhere. These are glimpses of the
            workplace and the environment where much of this journey unfolded.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-[1.2fr_.8fr]">
          <figure className="group">
            <div className="overflow-hidden">
              <img
                src="/images/office/office.jpeg"
                alt="Office environment"
                className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                loading="lazy"
              />
            </div>
            <figcaption className="mt-4 flex items-center justify-between">
              <span className="serif text-2xl">The workplace</span>
              <span className="mono text-[9px] tracking-widest text-[#77766e]">
                FIG. 01
              </span>
            </figcaption>
          </figure>

          <figure className="group md:pt-20">
            <div className="overflow-hidden">
              <img
                src="/images/office/Workstation.jpeg"
                alt="Workstation at the office"
                className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                loading="lazy"
              />
            </div>
            <figcaption className="mt-4 flex items-center justify-between">
              <span className="serif text-2xl">The workstation</span>
              <span className="mono text-[9px] tracking-widest text-[#77766e]">
                FIG. 02
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* CHAPTER DIRECTORY */}
      <section
        id="beginning"
        className="scroll-mt-16 px-6 py-24 md:px-16 md:py-32"
      >
        <div className="mb-14 flex items-end justify-between gap-6">
          <div>
            <Eyebrow>THE STORY, IN CHAPTERS</Eyebrow>
            <h2 className="serif mt-4 text-5xl md:text-7xl">
              Inside the journal.
            </h2>
          </div>

          <p className="hidden max-w-xs text-right text-sm leading-6 text-[#77766e] md:block">
            Four chapters from an experience that taught me more than I expected.
          </p>
        </div>

        <div className="grid gap-px bg-black/15 md:grid-cols-2">
          {chapters.map((chapter) => (
            <a
              key={chapter.number}
              href={chapter.href}
              className="group bg-[#eeeae1] p-7 transition-colors duration-300 hover:bg-[#ded8cd] md:p-10"
            >
              <div className="flex items-center justify-between">
                <span className="mono text-xs text-[#9b704e]">
                  {chapter.number} / 04
                </span>
                <ArrowUpRight
                  className="transition group-hover:-translate-y-1 group-hover:translate-x-1"
                  size={18}
                />
              </div>

              <Eyebrow>{chapter.tag}</Eyebrow>

              <h3 className="serif mt-5 text-4xl md:text-5xl">
                {chapter.title}
              </h3>

              <p className="mt-4 max-w-md text-sm leading-7 text-[#77766e]">
                {chapter.description}
              </p>
            </a>
          ))}
        </div>
      </section>

      {/* PEOPLE & MEMORIES */}
      <section
        id="people"
        className="scroll-mt-16 bg-[#e5dfd4] px-6 py-24 md:px-16 md:py-32"
      >
        <div className="grid gap-12 md:grid-cols-[.8fr_1.2fr]">
          <div>
            <Eyebrow>CHAPTER 02 · THE PEOPLE</Eyebrow>
            <h2 className="serif mt-5 text-5xl leading-[1.02] md:text-7xl">
              The people
              <br />
              make the <i>place.</i>
            </h2>
          </div>

          <div className="self-end">
            <p className="max-w-xl text-base leading-8 text-[#66645c]">
              Behind every learning experience are people who share their
              time, knowledge, encouragement, and kindness. I am grateful
              to the mentors, colleagues, and fellow interns who made these
              three months more meaningful.
            </p>
            <p className="serif mt-6 text-2xl italic text-[#9b795d]">
              Some lessons come from people, not textbooks.
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {people.map((person, index) => (
            <article key={person.name} className="group">
              <div className="overflow-hidden bg-[#d5cec2]">
                <img
                  src={person.image}
                  alt={person.name}
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                  loading="lazy"
                />
              </div>

              <div className="mt-5 flex items-center justify-between">
                <span className="mono text-[9px] tracking-[.17em] text-[#9b704e]">
                  PERSON / 0{index + 1}
                </span>
                <ArrowUpRight size={15} className="text-[#9b704e]" />
              </div>

              <h3 className="serif mt-3 text-2xl md:text-3xl">
                {person.name}
              </h3>

              <p className="mono mt-2 text-[9px] uppercase tracking-[.14em] text-[#9b704e]">
                {person.role}
              </p>

              <p className="mt-4 text-sm leading-7 text-[#77766e]">
                {person.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-20 border-t border-black/15 pt-10">
          <Eyebrow>WITH GRATITUDE</Eyebrow>
          <h3 className="serif mt-5 text-3xl md:text-5xl">
            To everyone who made a difference.
          </h3>

          <p className="mt-6 max-w-3xl text-sm leading-8 text-[#66645c]">
            Special thanks to Md. Toriqul Islam Bhai for supervising,
            sharing knowledge, explaining technical concepts, and helping
            me whenever I got stuck. My gratitude also goes to Md. Fazlul
            Haque Siddique Bhai, Khaled MD Ali Sir, and Md. Sahaib Mridha
            Bhai for their support throughout the journey. Forrukh Ahmed
            Shahed Bhai deserves special appreciation for his career
            guidance and advice. I am also grateful to Iqbal Ahmed Fakhrul
            Hasan Sir and Farah Zebin Apu for their encouragement and
            kindness.
          </p>

          <p className="mt-6 text-sm leading-8 text-[#66645c]">
            And to all the fellow interns from the Software, System, and
            Business Analyst teams—thank you for the conversations,
            collaboration, and memories.
          </p>
        </div>
      </section>

      {/* TECHNICAL JOURNAL */}
      <section
        id="work"
        className="scroll-mt-16 bg-[#1b1b17] px-6 py-24 text-[#eeeae1] md:px-16 md:py-32"
      >
        <div className="grid gap-12 md:grid-cols-[.8fr_1.2fr]">
          <div className="md:sticky md:top-28 md:self-start">
            <Eyebrow>CHAPTER 03 · THE TECHNICAL JOURNAL</Eyebrow>

            <h2 className="serif mt-5 text-5xl leading-[1.02] md:text-7xl">
              Learning by
              <br />
              <i>doing.</i>
            </h2>

            <p className="mt-7 max-w-md text-sm leading-8 text-white/55">
              My technical journey was a combination of guided tasks,
              hands-on exploration, documentation, troubleshooting,
              and independent learning. Here is a visual record of the
              systems and workflows I had the opportunity to explore.
            </p>

            <div className="mt-10 border-t border-white/20 pt-6">
              <p className="mono text-[9px] tracking-[.18em] text-[#b58b68]">
                AREAS OF EXPLORATION
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  "Rocky Linux",
                  "Ubuntu",
                  "Nginx",
                  "Jenkins",
                  "PostgreSQL",
                  "MySQL",
                  "Proxmox VE",
                  "Docker",
                  "Podman",
                  "Networking",
                  "Burp Suite",
                  "PrismERP",
                ].map((item) => (
                  <span
                    key={item}
                    className="border border-white/20 px-3 py-2 mono text-[9px] tracking-wider text-white/65 transition-colors duration-300 hover:border-[#b58b68] hover:text-white"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-white/20">
            {technicalWork.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.number}
                  className="grid gap-5 border-b border-white/20 py-8 sm:grid-cols-[.85fr_1.15fr] sm:items-center"
                >
                  <div className="overflow-hidden bg-white/5">
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="aspect-[4/3] w-full object-contain transition-transform duration-700 hover:scale-[1.04]"
                      loading="lazy"
                    />
                  </div>

                  <div>
                    <div className="flex items-center gap-3">
                      <span className="mono text-[10px] text-[#b58b68]">
                        {item.number}
                      </span>
                      <Icon size={15} className="text-[#b58b68]" />
                    </div>

                    <p className="mono mt-4 text-[9px] tracking-[.15em] text-[#b58b68]">
                      {item.category}
                    </p>

                    <h3 className="serif mt-2 text-2xl leading-tight md:text-3xl">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-xs leading-7 text-white/50">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* OFFICE & PEOPLE PHOTO ALBUM */}
      <section
        id="memories"
        className="scroll-mt-16 px-6 py-24 md:px-16 md:py-32"
      >
        <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <Eyebrow>CHAPTER 04 · THE PHOTO ALBUM</Eyebrow>
            <h2 className="serif mt-4 text-5xl md:text-7xl">
              Moments, kept.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-[#77766e]">
            The photographs tell the parts of the story that words cannot.
            A visual archive of people, workspaces, technical experiences,
            and memories from these three months.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <figure className="group">
            <div className="overflow-hidden">
              <img
                src="/images/office/office.jpeg"
                alt="Internship office"
                className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                loading="lazy"
              />
            </div>
            <figcaption className="mt-3 flex justify-between">
              <span className="serif text-xl">The office</span>
              <span className="mono text-[9px] tracking-widest text-[#77766e]">
                MEMORY 01
              </span>
            </figcaption>
          </figure>

          <figure className="group md:mt-16">
            <div className="overflow-hidden">
              <img
                src="/images/office/Workstation.jpeg"
                alt="Office workstation"
                className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                loading="lazy"
              />
            </div>
            <figcaption className="mt-3 flex justify-between">
              <span className="serif text-xl">A place to focus</span>
              <span className="mono text-[9px] tracking-widest text-[#77766e]">
                MEMORY 02
              </span>
            </figcaption>
          </figure>

          <figure className="group">
            <div className="overflow-hidden">
              <img
                src="/images/people/All_interns.jpeg"
                alt="All fellow interns"
                className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                loading="lazy"
              />
            </div>
            <figcaption className="mt-3 flex justify-between">
              <span className="serif text-xl">The people</span>
              <span className="mono text-[9px] tracking-widest text-[#77766e]">
                MEMORY 03
              </span>
            </figcaption>
          </figure>

          <figure className="group md:mt-16">
            <div className="overflow-hidden">
              <img
                src="/images/people/CEO.JPEG"
                alt="A memorable moment with the CEO"
                className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                loading="lazy"
              />
            </div>
            <figcaption className="mt-3 flex justify-between">
              <span className="serif text-xl">A memorable encounter</span>
              <span className="mono text-[9px] tracking-widest text-[#77766e]">
                MEMORY 04
              </span>
            </figcaption>
          </figure>

          <figure className="group">
            <div className="overflow-hidden">
              <img
                src="/images/people/Farahmam.jpeg"
                alt="A memorable moment with Farah Zebin Apu"
                className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                loading="lazy"
              />
            </div>
            <figcaption className="mt-3 flex justify-between">
              <span className="serif text-xl">Kindness remembered</span>
              <span className="mono text-[9px] tracking-widest text-[#77766e]">
                MEMORY 05
              </span>
            </figcaption>
          </figure>
        </div>

        <div className="mt-16 border-t border-black/15 pt-8 text-center">
          <p className="serif text-2xl italic text-[#9b795d]">
            Took the experience, kept the memories.
          </p>
        </div>
      </section>

      {/* CLOSING CHAPTER */}
      <section
        id="closing"
        className="relative scroll-mt-16 bg-[#c9b8a4] px-6 py-24 md:px-16 md:py-32"
      >
        <div className="mx-auto max-w-5xl text-center">
          <Eyebrow>THE CLOSING CHAPTER</Eyebrow>

          <h2 className="serif mt-7 text-6xl leading-[.98] tracking-tight md:text-8xl">
            The chapter ends.
            <br />
            <i>The learning doesn&apos;t.</i>
          </h2>

          <p className="mx-auto mt-8 max-w-xl text-base leading-8 text-[#51483f]">
            Three months cannot teach you everything, but they can change
            the way you approach learning. I leave this chapter with
            gratitude for the people I met, the systems I explored, the
            challenges I encountered, and the lessons I will carry into
            my journey towards System Engineering, DevOps, and Cloud Computing.
          </p>

          <div className="mx-auto mt-10 flex items-center justify-center gap-3 mono text-[10px] uppercase tracking-[.18em]">
            <Star size={13} />
            With gratitude
            <Star size={13} />
          </div>

          <p className="serif mt-12 text-3xl italic text-[#735b47]">
            Until the next chapter.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="flex flex-col gap-6 bg-[#171713] px-6 py-10 text-[#eeeae1] md:flex-row md:items-center md:justify-between md:px-16">
        <div>
          <p className="serif text-2xl">
            The Internship Journal.
          </p>
          <p className="mono mt-2 text-[9px] tracking-[.16em] text-white/40">
            A PERSONAL ARCHIVE BY RASHED MOJAMMEL
          </p>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
          <a
            href="https://protfolio-v10.vercel.app"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 mono text-[10px] uppercase tracking-[.14em] text-white/65 transition hover:text-white"
          >
            Back to portfolio <ArrowUpRight size={14} />
          </a>

          <span className="mono text-[9px] tracking-widest text-white/35">
            © 2026 · THE INTERNSHIP JOURNAL
          </span>
        </div>
      </footer>
    </main>
  );
}