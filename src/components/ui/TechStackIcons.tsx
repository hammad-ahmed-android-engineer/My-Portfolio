import React from "react";
import { TechIconKey } from "@/types/portfolio";

interface TechStackIconProps {
  iconKey: TechIconKey;
  className?: string;
}

export function TechStackIcon({ iconKey, className = "w-5 h-5" }: TechStackIconProps) {
  switch (iconKey) {
    case "kotlin":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <defs>
            <linearGradient id="kotlin-grad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7F52FF" />
              <stop offset="50%" stopColor="#C711E1" />
              <stop offset="100%" stopColor="#E44857" />
            </linearGradient>
          </defs>
          <path d="M3 3h18L12 12l9 9H3V3z" fill="url(#kotlin-grad)" />
        </svg>
      );

    case "android":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="#3DDC84">
          <path d="M17.523 15.341a.85.85 0 1 1 0-1.7.85.85 0 0 1 0 1.7zm-11.046 0a.85.85 0 1 1 0-1.7.85.85 0 0 1 0 1.7zm11.405-6.02 1.997-3.46a.416.416 0 0 0-.721-.416l-2.022 3.501A12.19 12.19 0 0 0 12 7.82c-1.855 0-3.611.398-5.136 1.126L4.842 5.445a.416.416 0 0 0-.721.416l1.997 3.46C2.688 11.186.343 14.659 0 18.76h24c-.343-4.101-2.688-7.574-6.118-9.439z" />
        </svg>
      );

    case "jetpack-compose":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path
            d="M12 2L3.5 6.9v10.2L12 22l8.5-4.9V6.9L12 2z"
            stroke="#4285F4"
            strokeWidth="1.8"
            fill="#4285F4"
            fillOpacity="0.15"
          />
          <path
            d="M12 6.2L6.8 9.2v5.6L12 17.8l5.2-3V9.2L12 6.2z"
            fill="#3DDC84"
          />
        </svg>
      );

    case "coroutines-flow":
      return (
        <svg
          viewBox="0 0 24 24"
          className={className}
          fill="none"
          stroke="#00D2FF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="#00D2FF" fillOpacity="0.2" />
        </svg>
      );

    case "clean-architecture":
      return (
        <svg
          viewBox="0 0 24 24"
          className={className}
          fill="none"
          stroke="#10B981"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polygon points="12 2 2 7 12 12 22 7 12 2" fill="#10B981" fillOpacity="0.2" />
          <polyline points="2 17 12 22 22 17" />
          <polyline points="2 12 12 17 22 12" />
        </svg>
      );

    case "dagger-hilt":
      return (
        <svg
          viewBox="0 0 24 24"
          className={className}
          fill="none"
          stroke="#F97316"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 2v6m0 8v6M4.93 4.93l4.24 4.24m5.66 5.66l4.24 4.24M2 12h6m8 0h6M4.93 19.07l4.24-4.24m5.66-5.66l4.24-4.24" />
          <circle cx="12" cy="12" r="3" fill="#F97316" fillOpacity="0.25" />
        </svg>
      );

    case "room-db":
      return (
        <svg
          viewBox="0 0 24 24"
          className={className}
          fill="none"
          stroke="#38BDF8"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <ellipse cx="12" cy="5" rx="8" ry="3" fill="#38BDF8" fillOpacity="0.2" />
          <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
          <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
        </svg>
      );

    case "material-3":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#A855F7" strokeWidth="1.9">
          <rect x="3" y="3" width="18" height="18" rx="4" fill="#A855F7" fillOpacity="0.15" />
          <polygon points="12 6 18 18 6 18" fill="#A855F7" fillOpacity="0.4" />
        </svg>
      );

    case "multi-module":
      return (
        <svg
          viewBox="0 0 24 24"
          className={className}
          fill="none"
          stroke="#2DD4BF"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="3" width="7" height="7" rx="1.5" fill="#2DD4BF" fillOpacity="0.2" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" fill="#2DD4BF" fillOpacity="0.2" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
        </svg>
      );

    case "java":
      return (
        <svg
          viewBox="0 0 24 24"
          className={className}
          fill="none"
          stroke="#F89820"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
          <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" fill="#F89820" fillOpacity="0.18" />
          <line x1="6" y1="2" x2="6" y2="4" />
          <line x1="10" y1="2" x2="10" y2="4" />
          <line x1="14" y1="2" x2="14" y2="4" />
        </svg>
      );

    case "retrofit-okhttp":
      return (
        <svg
          viewBox="0 0 24 24"
          className={className}
          fill="none"
          stroke="#22C55E"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M16 3h5v5" />
          <path d="M8 21H3v-5" />
          <path d="M21 3l-7 7" />
          <path d="M3 21l7-7" />
          <circle cx="12" cy="12" r="3" fill="#22C55E" fillOpacity="0.2" />
        </svg>
      );

    case "workmanager":
      return (
        <svg
          viewBox="0 0 24 24"
          className={className}
          fill="none"
          stroke="#818CF8"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
          <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
          <path d="M16 16h5v5" />
        </svg>
      );

    case "firebase":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path
            d="M4.5 19.5L7.8 4.2c.15-.6.95-.75 1.3-.2l2.4 4.1 3.1-5.8c.3-.55 1.1-.45 1.3.15L19.5 19.5 12 22l-7.5-2.5z"
            fill="#FFA000"
            fillOpacity="0.3"
            stroke="#FFCA28"
            strokeWidth="1.6"
          />
          <path d="M12 22l7.5-2.5L15.9 9.2 4.5 19.5 12 22z" fill="#FFCA28" />
        </svg>
      );

    case "checkout-tap":
      return (
        <svg
          viewBox="0 0 24 24"
          className={className}
          fill="none"
          stroke="#06B6D4"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="2" y="5" width="20" height="14" rx="2.5" fill="#06B6D4" fillOpacity="0.15" />
          <line x1="2" y1="10" x2="22" y2="10" />
          <line x1="6" y1="15" x2="10" y2="15" />
        </svg>
      );

    case "profiler-perf":
      return (
        <svg
          viewBox="0 0 24 24"
          className={className}
          fill="none"
          stroke="#F43F5E"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 14l4-4" />
          <path d="M3.34 19a10 10 0 1 1 17.32 0" fill="#F43F5E" fillOpacity="0.15" />
        </svg>
      );

    case "junit-mockk":
      return (
        <svg
          viewBox="0 0 24 24"
          className={className}
          fill="none"
          stroke="#10B981"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="#10B981" fillOpacity="0.18" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );

    case "camerax":
      return (
        <svg
          viewBox="0 0 24 24"
          className={className}
          fill="none"
          stroke="#A78BFA"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"
            fill="#A78BFA"
            fillOpacity="0.15"
          />
          <circle cx="12" cy="13" r="3.5" />
        </svg>
      );

    case "play-console":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path
            d="M4 3.5v17c0 .6.65.95 1.15.65l14.5-8.5c.5-.3.5-1 0-1.3L5.15 2.85C4.65 2.55 4 2.9 4 3.5z"
            fill="#34A853"
            fillOpacity="0.25"
            stroke="#34A853"
            strokeWidth="1.7"
          />
          <path d="M4.5 3.8l9.5 8.2-9.5 8.2" stroke="#4285F4" strokeWidth="1.5" />
        </svg>
      );

    case "git-ci-cd":
      return (
        <svg
          viewBox="0 0 24 24"
          className={className}
          fill="none"
          stroke="#FB923C"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="18" cy="18" r="3" fill="#FB923C" fillOpacity="0.2" />
          <circle cx="6" cy="6" r="3" fill="#FB923C" fillOpacity="0.2" />
          <path d="M13 6h3a2 2 0 0 1 2 2v7" />
          <line x1="6" y1="9" x2="6" y2="21" />
        </svg>
      );

    case "android-studio":
      return (
        <svg
          viewBox="0 0 24 24"
          className={className}
          fill="none"
          stroke="#34D399"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
          <line x1="14" y1="4" x2="10" y2="20" />
        </svg>
      );

    case "custom":
    default:
      return (
        <svg
          viewBox="0 0 24 24"
          className={className}
          fill="none"
          stroke="#10B981"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
  }
}
