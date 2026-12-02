import Container from "@/src/components/ui/Container";
import SectionHeading from "@/src/components/ui/SectionHeading";
import ArchitectureMotion from "@/src/components/sections/ArchitectureMotion";
import SectionAtmosphere from "../ui/SectionAtmosphere";

const architectureLayers = [
  {
    number: "01",
    title: "Experience",
    subtitle: "React & Mobile UI",
    description:
      "Composable web and mobile interfaces built with React and React Native, using reusable components, design systems, accessibility, responsive interactions, and predictable rendering performance.",
    technologies: [
      "React",
      "React Native",
      "TypeScript",
      "Reanimated",
      "Design Systems",
    ],
  },
  {
    number: "02",
    title: "Application",
    subtitle: "State & Logic",
    description:
      "Feature-oriented React and React Native architecture that separates presentation, state, business logic, and reusable behavior while keeping complex application flows predictable and testable.",
    technologies: [
      "React",
      "Redux Toolkit",
      "Zustand",
      "Feature Modules",
      "Custom Hooks",
    ],
  },
  {
    number: "03",
    title: "Data",
    subtitle: "Local & Remote",
    description:
      "Resilient data architecture designed for real-world mobile conditions with local persistence, caching, offline-first workflows, synchronization, and reliable API boundaries.",
    technologies: [
      "SQLite",
      "Drizzle ORM",
      "MMKV",
      "API Layer",
    ],
  },
  {
    number: "04",
    title: "Platform",
    subtitle: "Native Capabilities",
    description:
      "Bridging React Native with native platform capabilities through Swift, Objective-C, JSI, and TurboModules while keeping platform-specific complexity isolated and maintainable.",
    technologies: [
      "Swift",
      "Objective-C",
      "TurboModules",
      "JSI",
    ],
  },
  {
    number: "05",
    title: "Infrastructure",
    subtitle: "Delivery & Reliability",
    description:
      "Production engineering practices focused on automated delivery, quality gates, release confidence, observability, incident response, and long-term application reliability.",
    technologies: [
      "Azure DevOps",
      "CI/CD",
      "Sentry",
      "SonarQube",
    ],
  },
];

export default function Architecture() {
  return (
    <section
      id="architecture"
      className="relative overflow-hidden border-t border-white/10 py-32"
    >
      <SectionAtmosphere variant="violet" />

      {/* Ambient background */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-blue-500/[0.025] blur-3xl" />

      <Container className="relative">
        <SectionHeading
          eyebrow="Architecture"
          title="Systems that scale beyond the screen."
          description="I approach frontend and mobile engineering as a system — connecting React and React Native experiences with application logic, data, native capabilities, infrastructure, and production reliability."
        />

        <ArchitectureMotion layers={architectureLayers} />
      </Container>
    </section>
  );
}