import fs from "node:fs";
import path from "node:path";
import { getImageProps } from "next/image";
import { EmailJsContactBridge } from "@/components/emailjs-contact-bridge";
import { ProjectCaseStudyModal } from "@/components/project-case-study-modal";
import { siteConfig } from "@/config/site";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { skillGroups, skillSections } from "@/data/skills";
import { testimonials } from "@/data/testimonials";

function escapeAttribute(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function cardTechnologyLabel(technology: string) {
  return technology === "Neo4j JavaScript Driver" ? "Neo4j Driver" : technology;
}

const skillIconPaths: Record<(typeof skillGroups)[number]["icon"], string> = {
  monitor:
    '<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8M12 17v4"/>',
  server:
    '<rect width="20" height="8" x="2" y="2" rx="2"/><rect width="20" height="8" x="2" y="14" rx="2"/><path d="M6 6h.01M6 18h.01"/>',
  "brain-circuit":
    '<path d="M12 18V5a3 3 0 0 0-5.8-1.1 4 4 0 0 0-2.4 6.2 4 4 0 0 0 1.4 7.6A3.5 3.5 0 0 0 12 18Z"/><path d="M12 5h4l2 2M12 12h6M12 18h4l2-2"/><circle cx="20" cy="7" r="2"/><circle cx="20" cy="12" r="2"/><circle cx="20" cy="16" r="2"/><path d="M7 8v3l2 2M5 17l3-2"/>',
  database:
    '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7l10-5ZM2 12l10 5 10-5M2 17l10 5 10-5"/>',
  network:
    '<rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M12 8v4M5 16v-4h14v4"/>',
  "shield-check":
    '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
  cloud: '<path d="M20 16.2A4.5 4.5 0 0 0 18.5 7.5h-1.8A7 7 0 1 0 9 19h9.5"/>',
  plug: '<path d="M12 22v-5M9 7V2M15 7V2M7 7h10v5a5 5 0 0 1-10 0V7ZM5 7h14"/>',
};

function referenceSkillCard(group: (typeof skillGroups)[number]) {
  const icon = `<svg class="stack-card-icon" xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${skillIconPaths[group.icon]}</svg>`;

  const skills = group.skills
    .map((skill) => `<span class="pill">${escapeAttribute(skill)}</span>`)
    .join("");

  return `<article class="stack-card reveal">
    ${icon}
    <h3>${escapeAttribute(group.title)}</h3>
    <div class="pills">${skills}</div>
  </article>`;
}

function optimizedImage({
  src,
  alt,
  width,
  height,
  sizes,
  className,
  priority = false,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  const { props } = getImageProps({
    src,
    alt,
    width,
    height,
    sizes,
    priority,
  });

  return `<img src="${escapeAttribute(String(props.src))}" srcset="${escapeAttribute(
    String(props.srcSet),
  )}" sizes="${escapeAttribute(String(props.sizes))}" width="${width}" height="${height}" alt="${escapeAttribute(
    alt,
  )}"${className ? ` class="${className}"` : ""} decoding="async"${
    priority ? ' fetchpriority="high"' : ' loading="lazy" fetchpriority="auto"'
  }>`;
}

function referenceProjectCard(project: (typeof projects)[number]) {
  const categories = project.categories
    .map((category) => category.toLowerCase().replaceAll(" ", ""))
    .join(" ");

  const technologies = `<div class="pills">${(
    project.cardTechnologies ?? project.technologies.slice(0, 6)
  )
    .map(
      (technology) =>
        `<span class="pill">${escapeAttribute(cardTechnologyLabel(technology))}</span>`,
    )
    .join("")}</div>`;

  return `<article class="project reveal" data-cat="${escapeAttribute(categories)}">
    <span class="project-num">02 / ${escapeAttribute(project.label ?? project.categories[0])}</span>
    <h3>${escapeAttribute(project.title)}</h3>
    <p>${escapeAttribute(project.description)}</p>
    <div class="visual"><div class="screen"></div></div>
    ${technologies}
    <div class="project-meta">
      <div class="project-links">
        <button class="mini case" type="button" data-case-study-slug="${escapeAttribute(project.slug)}">Case study</button>
        <a class="mini" href="${escapeAttribute(project.github)}" target="_blank" rel="noopener noreferrer" aria-label="View ${escapeAttribute(project.title)} source code">Code ↗</a>
        <a class="mini" href="${escapeAttribute(project.live ?? "")}" target="_blank" rel="noopener noreferrer" aria-label="Open ${escapeAttribute(project.title)} live application">Live ↗</a>
      </div>
    </div>
  </article>`;
}

function referenceExperienceCard(item: (typeof experience)[number]) {
  return `<article class="job reveal">
    <div class="job-date">${escapeAttribute(item.date.toUpperCase())}</div>
    <div class="job-card">
      <div class="job-top">
        <div>
          <h3>${escapeAttribute(item.role)}</h3>
          <div class="company">${escapeAttribute(item.company)}</div>
        </div>
        <span class="pill">${escapeAttribute(item.tag)}</span>
      </div>
      <ul>${item.bullets.map((bullet) => `<li>${escapeAttribute(bullet)}</li>`).join("")}</ul>
    </div>
  </article>`;
}

function getReferenceBody() {
  const source = fs.readFileSync(
    path.join(
      process.cwd(),
      "akshay-engineering-portfolio-final-responsive-fixed.html",
    ),
    "utf8",
  );

  const body = source.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1];

  if (!body) throw new Error("Reference HTML body could not be read.");

  let homepage = body
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(
      /src="data:image\/[^;]+;base64,[^"]+"/i,
      optimizedImage({
        src: "/images/profile/akshay-ram-chavan-transparent.png",
        alt: "Akshay Ram Chavan",
        width: 1086,
        height: 1448,
        sizes: "(max-width: 680px) 44vw, 24vw",
        priority: true,
      }).slice(5, -1),
    );

  const projectsWithoutCaseStudies = projects.filter(
    (project) => project.hasCaseStudy === false,
  );

  if (projectsWithoutCaseStudies.length > 0) {
    homepage = homepage.replace(
      '<article class="project reveal" data-cat="fullstack ai backend">',
      `${projectsWithoutCaseStudies.map(referenceProjectCard).join("")}<article class="project reveal" data-cat="fullstack ai backend">`,
    );

    let projectNumber = 0;

    homepage = homepage.replace(
      /(<span class="project-num">)\d{2}(\s*\/)/g,
      (_match, opening: string, separator: string) =>
        `${opening}${String(++projectNumber).padStart(2, "0")}${separator}`,
    );
  }

  projects.forEach((project, index) => {
    homepage = homepage.replace(
      '<div class="visual"><div class="screen"></div></div>',
      `<div class="visual">${optimizedImage({
        src: project.image,
        alt: project.imageAlt,
        width: 1600,
        height: 900,
        sizes:
          index === 0
            ? "(max-width: 980px) 100vw, 66vw"
            : "(max-width: 680px) 100vw, 33vw",
        className: `screen project-image project-image--${project.imageFit}`,
        priority: index === 0,
      })}</div>`,
    );
  });

  let cardIndex = 0;

  homepage = homepage.replace(
    /<article\s+class="project(?: featured)? reveal"[\s\S]*?<\/article>/g,
    (card) => {
      const project = projects[cardIndex++];

      if (!project) return card;

      const chips = `<div class="pills">${(
        project.cardTechnologies ?? project.technologies.slice(0, 6)
      )
        .map(
          (technology) =>
            `<span class="pill">${escapeAttribute(cardTechnologyLabel(technology))}</span>`,
        )
        .join("")}</div>`;

      return card
        .replace(/\s*<div class="pills">[\s\S]*?<\/div>/, "")
        .replace(/<button class="mini case"[\s\S]*?<\/button\s*>/, "")
        .replace(/(<div class="visual">[\s\S]*?<\/div>)/, `$1${chips}`)
        .replace(
          '<div class="project-links">',
          `<div class="project-links"><button class="mini case" type="button" data-case-study-slug="${escapeAttribute(project.slug)}">Case study</button>`,
        )
        .replace(
          /(<article\s+class="project(?: featured)? reveal")/,
          `$1 data-project-slug="${escapeAttribute(project.slug)}"`,
        );
    },
  );

  homepage = homepage.replace(
    /\s*<div\s+id="caseModal"[\s\S]*?<\/div>\s*<\/div>\s*(?=<div id="error404">)/,
    "",
  );

  let testimonialIndex = 0;

  homepage = homepage.replace(
    /<div class="proof-avatar">[\s\S]*?<\/div>/g,
    () => {
      const testimonial = testimonials[testimonialIndex++];

      const initials = testimonial.name
        .split(" ")
        .map((part) => part[0])
        .join("");

      return `<div class="proof-avatar">${optimizedImage({
        src: testimonial.image,
        alt: testimonial.name,
        width: 160,
        height: 160,
        sizes: "62px",
      })}<span class="avatar-fallback" aria-hidden="true">${initials}</span></div>`;
    },
  );

  homepage = homepage.replace(
    /<a\s+class="btn magnetic"\s+href="https:\/\/drive\.google\.com[\s\S]*?<\/a\s*>/,
    `<a class="btn magnetic" href="${siteConfig.resume}" download="${siteConfig.resumeDownloadName}" aria-label="Download Akshay Ram Chavan résumé">Download résumé ↓</a>`,
  );

  const skillGridPattern =
    /(<div class="stack-grid">)\s*(?:<article class="stack-card reveal">[\s\S]*?<\/article>\s*)+(<\/div>)/;

  if (!skillGridPattern.test(homepage)) {
    throw new Error("Reference skill grid could not be read.");
  }

  const groupedSkills = skillSections
    .map((section, index) => {
      const cards = section.groupTitles
        .map((title) => {
          const group = skillGroups.find((item) => item.title === title);

          if (!group) {
            throw new Error(`Skill group not found: ${title}`);
          }

          return referenceSkillCard(group);
        })
        .join("");

      const sectionNumber = String(index + 1).padStart(2, "0");
      const headingId = `skills-${section.id}`;

      return `<div class="capability-group" role="group" aria-labelledby="${headingId}">
        <div class="capability-group-heading">
          <span class="capability-group-number" aria-hidden="true">${sectionNumber}</span>
          <h3 id="${headingId}" class="capability-group-title">${escapeAttribute(section.title)}</h3>
          <span class="capability-group-divider" aria-hidden="true"></span>
        </div>
        <div class="stack-grid">${cards}</div>
      </div>`;
    })
    .join("");

  homepage = homepage.replace(
    skillGridPattern,
    () => `<div class="capability-groups">${groupedSkills}</div>`,
  );

  const maybankTag = experience.find(
    (item) => item.role === "Product Engineer Intern",
  )?.tag;

  const opethicTag = experience.find(
    (item) => item.role === "Junior Software Developer",
  )?.tag;

  if (maybankTag) {
    homepage = homepage.replace(
      '<span class="pill">Fintech</span>',
      `<span class="pill">${maybankTag}</span>`,
    );
  }

  if (opethicTag) {
    homepage = homepage.replace(
      '<span class="pill">SaaS</span>',
      `<span class="pill">${opethicTag}</span>`,
    );
  }

  const newestExperience = experience[0];
  if (newestExperience) {
    homepage = homepage.replace(
      '<article class="job reveal">',
      `${referenceExperienceCard(newestExperience)}<article class="job reveal">`,
    );
  }

  homepage = homepage
    .replace("<div class=\"eyebrow\">Machine coding & labs</div>", '<div class="eyebrow">ENGINEERING LABS</div>')
    .replace(
      /Focused builds that expose architecture, state, APIs and\s*reasoning—useful signals beyond polished projects\./,
      "Focused builds that expose architecture, state, APIs, constraints and engineering reasoning beyond polished project screenshots.",
    )
    .replace(
      /<button class="icon-btn" id="show404">View 404<\/button>/,
      '<span id="show404" aria-hidden="true" hidden></span>',
    )
    .replace(
      /<div id="error404">\s*<div>\s*<div class="error-code">404<\/div>[\s\S]*?<button class="btn primary" id="close404">Back home<\/button>\s*<\/div>\s*<\/div>/,
      '<div id="error404" aria-hidden="true" hidden><span id="close404" aria-hidden="true"></span></div>',
    );

  homepage = homepage
    .replace(
      /(<div class="role-line">\s*)Full Stack Engineer\s*<span>·<\/span>\s*Product Engineer\s*<span>·<\/span>\s*Backend-minded(\s*<\/div>)/,
      "$1Full Stack Developer <span>·</span> Backend Developer <span>·</span> GenAI Developer$2",
    )
    .replace(
      /testing, releases and production support—from AI startup velocity\s+at SuperAGI to enterprise-grade delivery at Maybank\./,
      "testing, releases and production support—from consumer OTT product ownership at PlotPix and AI startup velocity at SuperAGI to enterprise-grade delivery at Maybank.",
    )
    .replace(
      /Open to Full Stack, Backend, Frontend and Product Engineering\s+roles at early-stage startups, YC companies, AI startups and\s+product teams where execution quality matters\./,
      "Open to Full Stack, Backend and GenAI engineering roles at early-stage startups, YC companies, AI startups and product teams where execution quality matters.",
    )
    .replace(
      "Profile: leetcode.com/akshayrchavan07",
      "Profile: leetcode.com/u/AkshayChavan/",
    )
    .replace("https://linkedin.com/in/akshayrchavan07", siteConfig.linkedin)
    .replace(
      '<li><a href="#contact">Contact</a></li>',
      '<li><a href="#contact">Contact</a></li><li class="mobile-theme"><span>Theme</span><button id="mobileThemeBtn" type="button" aria-pressed="false"><span data-theme-state>Dark</span><span data-theme-icon aria-hidden="true">☾</span></button></li><li class="mobile-hire"><a href="#contact">Hire me ↗</a></li>',
    )
    .replace(
      /<a class="icon-btn hire"\s+href="mailto:akshayrchavan07@gmail\.com"/,
      '<a class="icon-btn hire" href="#contact"',
    )
    .replace(
      /<a\s+class="btn primary magnetic"\s+href="mailto:akshayrchavan07@gmail\.com"\s*>Email me ↗<\/a\s*>/,
      `<a class="btn primary magnetic" href="${siteConfig.emailGmail}" target="_blank" rel="noopener noreferrer" aria-label="Email Akshay Ram Chavan using Gmail">Email me ↗</a>`,
    )
    .replace(
      /(<a\s+class="btn magnetic"\s+href="https:\/\/github\.com\/akshaychavan23031998"\s+target="_blank"\s+rel="noopener"\s*>GitHub ↗<\/a\s*>)/,
      `$1<a class="btn magnetic" href="${siteConfig.leetcode}" target="_blank" rel="noopener noreferrer" aria-label="View Akshay Ram Chavan on LeetCode">LeetCode ↗</a>`,
    );

  return homepage;
}

export default function Home() {
  return (
    <>
      <div
        className="reference-page-shell"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: getReferenceBody() }}
      />
      <EmailJsContactBridge />
      <ProjectCaseStudyModal />
    </>
  );
}
