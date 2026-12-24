import { skillGroups, skillSections } from "@/data/skills";

const originalInterfaceSkills = [
  "React.js",
  "Next.js",
  "TypeScript",
  "JavaScript (ES6+)",
  "Redux Toolkit",
  "Tailwind CSS",
  "Responsive Design",
  "Performance Optimization",
];

const originalQualitySkills = [
  "Jest",
  "JUnit",
  "Mockito",
  "JaCoCo",
  "SonarQube",
  "React Testing Library",
  "Playwright",
];

const expectedCategoryTitles = [
  "Frontend Engineering",
  "Backend & API Engineering",
  "GenAI & LLM Engineering",
  "Database Engineering",
  "Caching & Data Access",
  "Distributed Systems & Architecture",
  "Testing & Quality Engineering",
  "DevOps, Cloud & Observability",
  "Product & Platform Integrations",
];

test("JavaScript is consolidated without removing an interface skill", () => {
  const skills = skillGroups.find(
    (group) => group.title === "Frontend Engineering",
  )?.skills;

  expect(skills).toBeDefined();

  expect(
    skills?.filter((skill) => skill === "JavaScript (ES6+)"),
  ).toHaveLength(1);

  for (const skill of originalInterfaceSkills) {
    expect(skills).toContain(skill);
  }
});

test("Grafana belongs to observability without removing a quality skill", () => {
  const qualitySkills = skillGroups.find(
    (group) => group.title === "Testing & Quality Engineering",
  )?.skills;

  const deliverySkills = skillGroups.find(
    (group) => group.title === "DevOps, Cloud & Observability",
  )?.skills;

  expect(qualitySkills).toBeDefined();
  expect(deliverySkills).toBeDefined();

  expect(qualitySkills).not.toContain("Grafana");

  expect(
    deliverySkills?.filter((skill) => skill === "Grafana"),
  ).toHaveLength(1);

  for (const skill of originalQualitySkills) {
    expect(qualitySkills).toContain(skill);
  }
});

test("all nine engineering capability categories appear in the approved order", () => {
  expect(skillGroups).toHaveLength(9);

  expect(skillGroups.map((group) => group.title)).toEqual(
    expectedCategoryTitles,
  );

  expect(new Set(skillGroups.map((group) => group.title)).size).toBe(9);
});

test("each capability category has a unique icon", () => {
  expect(skillGroups.map((group) => group.icon)).toEqual([
    "monitor",
    "server",
    "brain-circuit",
    "database",
    "layers",
    "network",
    "shield-check",
    "cloud",
    "plug",
  ]);

  expect(new Set(skillGroups.map((group) => group.icon)).size).toBe(9);
});

test("engineering capabilities are organized into three ordered sections", () => {
  expect(skillSections).toHaveLength(3);

  expect(skillSections).toEqual([
    {
      id: "primary-engineering",
      title: "Primary engineering capabilities",
      groupTitles: [
        "Frontend Engineering",
        "Backend & API Engineering",
        "GenAI & LLM Engineering",
      ],
    },
    {
      id: "system-engineering",
      title: "System engineering depth",
      groupTitles: [
        "Database Engineering",
        "Caching & Data Access",
        "Distributed Systems & Architecture",
      ],
    },
    {
      id: "production-engineering",
      title: "Production engineering capabilities",
      groupTitles: [
        "Testing & Quality Engineering",
        "DevOps, Cloud & Observability",
        "Product & Platform Integrations",
      ],
    },
  ]);
});

test("every capability category belongs to exactly one section", () => {
  const assignedTitles = skillSections.flatMap(
    (section) => [...section.groupTitles],
  );

  expect(assignedTitles).toEqual(expectedCategoryTitles);
  expect(new Set(assignedTitles).size).toBe(9);

  for (const section of skillSections) {
    expect(section.groupTitles).toHaveLength(3);
  }
});

test("all approved skill entries are present without duplicates", () => {
  const allSkills = skillGroups.flatMap(
    (group): string[] => [...group.skills],
  );

  expect(skillGroups.map((group) => group.skills.length)).toEqual([
    12, 18, 13, 10, 6, 16, 10, 17, 9,
  ]);

  expect(allSkills).toHaveLength(111);

  const normalizedSkills = allSkills.map((skill) =>
    skill.trim().toLowerCase(),
  );

  expect(new Set(normalizedSkills).size).toBe(allSkills.length);

  for (const skill of allSkills) {
    expect(skill.trim().length).toBeGreaterThan(0);
    expect(skill).toBe(skill.trim());
  }
});
