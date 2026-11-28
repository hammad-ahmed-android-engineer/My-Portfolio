import { TechStackItem, SkillCategory, Project, Experience } from "@/types/portfolio";

export const CORE_TECH_ITEMS: TechStackItem[] = [
  {
    id: "kotlin",
    name: "Kotlin",
    category: "Core Language",
    accentColor: "#7F52FF",
    badgeBg: "from-[#7F52FF]/20 via-[#C711E1]/15 to-[#E44857]/20",
    iconKey: "kotlin",
  },
  {
    id: "android",
    name: "Android SDK",
    category: "Native Platform",
    accentColor: "#3DDC84",
    badgeBg: "from-[#3DDC84]/20 to-emerald-500/15",
    iconKey: "android",
  },
  {
    id: "jetpack-compose",
    name: "Jetpack Compose",
    category: "Declarative UI",
    accentColor: "#4285F4",
    badgeBg: "from-[#4285F4]/20 via-[#3DDC84]/15 to-cyan-500/20",
    iconKey: "jetpack-compose",
  },
  {
    id: "coroutines-flow",
    name: "Coroutines & Flow",
    category: "Reactive Concurrency",
    accentColor: "#00D2FF",
    badgeBg: "from-cyan-500/20 to-blue-500/15",
    iconKey: "coroutines-flow",
  },
  {
    id: "clean-architecture",
    name: "Clean Architecture",
    category: "MVVM • MVI • UDF",
    accentColor: "#10B981",
    badgeBg: "from-emerald-500/20 to-teal-500/15",
    iconKey: "clean-architecture",
  },
  {
    id: "dagger-hilt",
    name: "Dagger Hilt & Koin",
    category: "Dependency Injection",
    accentColor: "#F97316",
    badgeBg: "from-orange-500/20 to-amber-500/15",
    iconKey: "dagger-hilt",
  },
  {
    id: "room-db",
    name: "Room Database",
    category: "Offline-First SQLite",
    accentColor: "#38BDF8",
    badgeBg: "from-sky-500/20 to-indigo-500/15",
    iconKey: "room-db",
  },
  {
    id: "material-3",
    name: "Material Design 3",
    category: "Design System",
    accentColor: "#A855F7",
    badgeBg: "from-purple-500/20 to-fuchsia-500/15",
    iconKey: "material-3",
  },
  {
    id: "multi-module",
    name: "Multi-Module Gradle",
    category: "Kotlin DSL • Build Logic",
    accentColor: "#02303A",
    badgeBg: "from-teal-500/20 to-emerald-500/15",
    iconKey: "multi-module",
  },
  {
    id: "java",
    name: "Java & Android NDK",
    category: "Legacy & Native Interop",
    accentColor: "#F89820",
    badgeBg: "from-amber-500/20 to-red-500/15",
    iconKey: "java",
  },
];

export const ECOSYSTEM_TECH_ITEMS: TechStackItem[] = [
  {
    id: "retrofit-okhttp",
    name: "Retrofit 2 & OkHttp 4",
    category: "REST Networking",
    accentColor: "#22C55E",
    badgeBg: "from-green-500/20 to-emerald-500/15",
    iconKey: "retrofit-okhttp",
  },
  {
    id: "workmanager",
    name: "WorkManager & Sync",
    category: "Background Execution",
    accentColor: "#6366F1",
    badgeBg: "from-indigo-500/20 to-violet-500/15",
    iconKey: "workmanager",
  },
  {
    id: "firebase",
    name: "Firebase & Crashlytics",
    category: "99.99% Crash-Free Telemetry",
    accentColor: "#FFCA28",
    badgeBg: "from-amber-400/20 to-orange-500/15",
    iconKey: "firebase",
  },
  {
    id: "checkout-tap",
    name: "Checkout.com & Tap SDK",
    category: "3DS2 Payment Gateways",
    accentColor: "#06B6D4",
    badgeBg: "from-cyan-500/20 to-blue-600/15",
    iconKey: "checkout-tap",
  },
  {
    id: "profiler-perf",
    name: "Android Profiler & R8",
    category: "ANR & Cold-Start Tuning",
    accentColor: "#EC4899",
    badgeBg: "from-pink-500/20 to-rose-500/15",
    iconKey: "profiler-perf",
  },
  {
    id: "junit-mockk",
    name: "JUnit 5 • MockK • Turbine",
    category: "Automated Unit Testing",
    accentColor: "#10B981",
    badgeBg: "from-emerald-500/20 to-green-500/15",
    iconKey: "junit-mockk",
  },
  {
    id: "camerax",
    name: "CameraX & Media APIs",
    category: "Hardware & QR Scanning",
    accentColor: "#8B5CF6",
    badgeBg: "from-violet-500/20 to-purple-500/15",
    iconKey: "camerax",
  },
  {
    id: "play-console",
    name: "Google Play Console",
    category: "Release & Staged Rollouts",
    accentColor: "#34A853",
    badgeBg: "from-emerald-500/20 via-blue-500/15 to-amber-500/15",
    iconKey: "play-console",
  },
  {
    id: "git-ci-cd",
    name: "GitHub Actions & CI/CD",
    category: "Automated Pipelines",
    accentColor: "#E44C30",
    badgeBg: "from-orange-500/20 to-rose-500/15",
    iconKey: "git-ci-cd",
  },
  {
    id: "android-studio",
    name: "Android Studio & ADB",
    category: "IDE & Profiling Suite",
    accentColor: "#3DDC84",
    badgeBg: "from-emerald-500/20 to-cyan-500/15",
    iconKey: "android-studio",
  },
];

/**
 * Merges curated Android tech stack items with any custom technologies added via the Admin Panel.
 */
export function buildTechCarouselRows(
  skills?: SkillCategory[],
  projects?: Project[],
  experiences?: Experience[]
): { rowOne: TechStackItem[]; rowTwo: TechStackItem[] } {
  const knownNamesLower = new Set(
    [...CORE_TECH_ITEMS, ...ECOSYSTEM_TECH_ITEMS].flatMap((item) => [
      item.name.toLowerCase(),
      ...item.name.toLowerCase().split(/[\s•&/]+/),
    ])
  );

  const extraTechNames = new Set<string>();
  skills?.forEach((cat) =>
    cat.skills?.forEach((s) => {
      if (s.name && s.highlight) extraTechNames.add(s.name.trim());
    })
  );
  projects?.forEach((p) =>
    p.techStack?.forEach((t) => {
      if (t) extraTechNames.add(t.trim());
    })
  );
  experiences?.forEach((e) =>
    e.skills?.forEach((s) => {
      if (s) extraTechNames.add(s.trim());
    })
  );

  const dynamicExtraItems: TechStackItem[] = Array.from(extraTechNames)
    .filter((name) => {
      const lower = name.toLowerCase();
      if (knownNamesLower.has(lower)) return false;
      for (const known of knownNamesLower) {
        if (known.length > 3 && (lower.includes(known) || known.includes(lower))) {
          return false;
        }
      }
      return true;
    })
    .slice(0, 6)
    .map((name, i) => ({
      id: `dynamic-tech-${i}`,
      name,
      category: "Production Stack",
      accentColor: "#10B981",
      badgeBg: "from-emerald-500/20 to-cyan-500/15",
      iconKey: "custom",
    }));

  return {
    rowOne: [...CORE_TECH_ITEMS, ...dynamicExtraItems.slice(0, 3)],
    rowTwo: [...ECOSYSTEM_TECH_ITEMS, ...dynamicExtraItems.slice(3, 6)],
  };
}
