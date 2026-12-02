import {
  BrainCircuit,
  Code2,
  Database,
  GitBranch,
  Layers3,
  Smartphone,
} from "lucide-react";

import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import ScrollReveal from "../ui/ScrollReveal";

type SkillCard = {
  number: string;
  title: string;
  description: string;
  icon: React.ElementType;
  tags: string[];
  focus?: boolean;
};

const skills: SkillCard[] = [
  {
    number: "01",
    title: "Mobile Engineering",
    description:
      "Building production-grade cross-platform applications with deep native platform experience.",
    icon: Smartphone,
    tags: [
      "React Native",
      "TypeScript",
      "JavaScript",
      "Expo",
      "Swift",
      "Objective-C",
      "iOS",
    ],
  },
  {
    number: "02",
    title: "Architecture",
    description:
      "Designing scalable mobile systems with clear boundaries, performance, and long-term maintainability.",
    icon: Layers3,
    focus: true,
    tags: [
      "New Architecture",
      "Fabric",
      "JSI",
      "TurboModules",
      "Feature Architecture",
      "Offline-first",
      "SDUI",
    ],
  },
  {
    number: "03",
    title: "State & Data",
    description:
      "Designing predictable state flows, local persistence, and reliable data access layers.",
    icon: Database,
    tags: [
      "Redux Toolkit",
      "Zustand",
      "SQLite",
      "Drizzle ORM",
      "MMKV",
      "REST APIs",
      "Caching",
    ],
  },
  {
    number: "04",
    title: "Engineering Systems",
    description:
      "Improving developer workflows through automation, CI/CD, quality gates, and reliable delivery systems.",
    icon: GitBranch,
    tags: [
      "Azure DevOps",
      "GitHub",
      "CI/CD",
      "SonarQube",
      "Pre-commit",
      "Automation",
      "Release Engineering",
    ],
  },
  {
    number: "05",
    title: "AI Engineering",
    description:
      "Applying LLMs and AI-assisted workflows to improve engineering productivity and code quality.",
    icon: BrainCircuit,
    focus: true,
    tags: [
      "LLM",
      "AI PR Review",
      "Comment Resolution",
      "Prompt Engineering",
      "Ollama",
      "AI Tooling",
    ],
  },
  {
  number: "06",
  title: "Frontend & Development",
  description:
    "Strong foundations across frontend development, reusable UI systems, and modern application tooling.",
  icon: Code2,
  tags: [
    "React",
    "Next.js",
    "React Native",
    "Reusable UI",
    "JavaScript",
    "TypeScript",
  ],
},
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="section-divider relative overflow-hidden py-24 sm:py-28 lg:py-32"
    >
      <Container>
        <ScrollReveal>
          <SectionHeading
            eyebrow="Engineering Expertise"
            title="How I build mobile systems."
            description="A practical combination of mobile engineering, architecture, data systems, developer tooling, and AI-powered engineering."
          />
        </ScrollReveal>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          {skills.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <ScrollReveal
                key={skill.number}
                delay={index * 0.04}
                className="h-full"
              >
                <article
                  className="
                    group relative flex h-[550px] min-h-[550px] w-full
                    flex-col overflow-hidden rounded-2xl
                    border border-white/[0.08]
                    bg-white/[0.015]
                    p-7
                    transition-colors duration-300
                    hover:border-white/[0.14]
                    hover:bg-white/[0.025]
                    sm:p-8
                  "
                >
                  {/* Subtle bottom accent */}
                  <div
                    className="
                      pointer-events-none absolute inset-x-0 bottom-0
                      h-px opacity-0
                      bg-gradient-to-r
                      from-transparent via-violet-400/60 to-transparent
                      transition-opacity duration-300
                      group-hover:opacity-100
                    "
                  />

                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div
                      className="
                        flex h-16 w-16 items-center justify-center
                        rounded-2xl
                        border border-white/[0.08]
                        bg-white/[0.02]
                        text-blue-300
                        transition-colors duration-300
                        group-hover:border-white/[0.14]
                      "
                    >
                      <Icon
                        size={27}
                        strokeWidth={1.6}
                      />
                    </div>

                    <span
                      className="
                        pt-3
                        font-mono text-sm
                        tracking-[0.18em]
                        text-neutral-600
                      "
                    >
                      {skill.number}
                    </span>
                  </div>

                  {/* Title */}
                  <div className="mt-11">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3
                        className="
                          text-[27px] font-semibold
                          tracking-[-0.035em]
                          text-white
                        "
                      >
                        {skill.title}
                      </h3>

                      {skill.focus && (
                        <span
                          className="
                            rounded-full
                            border border-violet-400/20
                            bg-violet-400/[0.04]
                            px-3 py-1
                            font-mono text-[10px]
                            font-medium uppercase
                            tracking-[0.18em]
                            text-violet-300/80
                          "
                        >
                          Focus
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Description */}
                  <p
                    className="
                      mt-5
                      max-w-[420px]
                      text-[16px]
                      leading-7
                      text-neutral-500
                    "
                  >
                    {skill.description}
                  </p>

                  {/* Tags */}
                  <div className="mt-auto flex flex-wrap gap-3 pt-10">
                    {skill.tags.map((tag) => (
                      <span
                        key={tag}
                        className="
                          rounded-full
                          border border-white/[0.08]
                          bg-white/[0.015]
                          px-4 py-2
                          text-sm
                          text-neutral-400
                          transition-colors duration-200
                          group-hover:border-white/[0.1]
                        "
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}