import { useParams, Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { getServiceData, ServiceProject } from "@/data/serviceData";
import { Camera, Eye, HardDrive, Network, Settings, Smartphone, Video, Wrench } from "lucide-react";

// ─── Icons ────────────────────────────────────────────────────────────────────

const ArrowLeft = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 12H5M12 5l-7 7 7 7" />
  </svg>
);

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const ArrowRight = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

const GithubIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const ExternalLinkIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
  </svg>
);

const CalendarIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" />
  </svg>
);

// ─── Hero Icons ───────────────────────────────────────────────────────────────

const HeroIcons: Record<string, () => JSX.Element> = {
  "shield-lock": () => (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3l8 4v5c0 5-3.5 9.5-8 11-4.5-1.5-8-6-8-11V7l8-4z" />
      <rect x="9" y="11" width="6" height="5" rx="1" /><path d="M12 11V9a2 2 0 114 0" />
    </svg>
  ),
  "network": () => (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="5" r="2" /><circle cx="5" cy="19" r="2" /><circle cx="19" cy="19" r="2" />
      <path d="M12 7v4M10 18H6.5l-1.5-2M14 18h3.5l1.5-2M12 11l-5 5M12 11l5 5" />
    </svg>
  ),
  "building-skyscraper": () => (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 21h18M5 21V7l7-4 7 4v14M9 9h2m2 0h2M9 13h2m2 0h2M9 17h2m2 0h2" />
    </svg>
  ),
  "chart-dots": () => (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 3v18h18" />
      <circle cx="7" cy="15" r="1.5" /><circle cx="12" cy="10" r="1.5" /><circle cx="17" cy="6" r="1.5" />
      <path d="M7 15l5-5 5-4" strokeDasharray="2 2" />
    </svg>
  ),
  "headset": () => (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 14v-4a8 8 0 1116 0v4" />
      <path d="M4 14a2 2 0 002 2h1a2 2 0 002-2v-2a2 2 0 00-2-2H6a2 2 0 00-2 2v2zM15 14a2 2 0 002 2h1a2 2 0 002-2v-2a2 2 0 00-2-2h-1a2 2 0 00-2 2v2z" />
    </svg>
  ),
  "presentation-analytics": () => (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 5h18v12H3zM12 17v4M8 21h8" /><path d="M8 13l2-3 2 2 3-4" />
    </svg>
  ),
  "code": () => (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
    </svg>
  ),

  "cctv": () => (
    <svg
      width="48"
      height="48"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 10.5L16.5 5l3 7.5L6 18z" />
      <path d="M16.5 5l2.5-2 3 7.5-2.5 2" />
      <path d="M6 18l-1 3" />
      <path d="M10 16.5l1.5 3" />
      <path d="M3 21h10" />
    </svg>
  ),

};


const makeIcon = (d: string) => () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d={d} />
  </svg>
);

const FeatureIconMap: Record<string, () => JSX.Element> = {
  // General / Default
  default: makeIcon(
    "M12 8v4l3 3 M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z"
  ),

  // Hardware Support
  laptop: makeIcon(
    "M3 5h18v12H3z M2 21h20l-2-4H4l-2 4Z"
  ),
  monitor: makeIcon(
    "M3 4h18v13H3z M12 17v4 M8 21h8"
  ),
  desktop: makeIcon(
    "M3 3h18v14H3z M12 17v4 M8 21h8 M7 7h10"
  ),
  "device-laptop": makeIcon(
    "M3 5h18v12H3z M2 21h20l-2-4H4l-2 4Z"
  ),
  printer: makeIcon(
    "M6 9V3h12v6 M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2 M6 14h12v7H6z"
  ),
  cpu: makeIcon(
    "M9 9h6v6H9z M9 2v3 M15 2v3 M9 19v3 M15 19v3 M2 9h3 M2 15h3 M19 9h3 M19 15h3 M5 5h14v14H5z"
  ),
  wrench: makeIcon(
    "M14.7 6.3a5 5 0 0 0-6.4 6.4L3 18l3 3 5.3-5.3a5 5 0 0 0 6.4-6.4L14 13l-3-3 3.7-3.7Z"
  ),
  tool: makeIcon(
    "M14.7 6.3a5 5 0 0 0-6.4 6.4L3 18l3 3 5.3-5.3a5 5 0 0 0 6.4-6.4L14 13l-3-3 3.7-3.7Z"
  ),
  settings: makeIcon(
    "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.7 2.9-.2-.1a1.7 1.7 0 0 0-1.9.3l-.1.1h-3.4l-.1-.2a1.7 1.7 0 0 0-1.5-1.1 1.7 1.7 0 0 0-1.5 1.1l-.1.2H6l-.1-.2a1.7 1.7 0 0 0-1.9-.3l-.2.1-1.7-2.9.1-.1a1.7 1.7 0 0 0 .3-1.9l-.1-.2v-3.4l.2-.1a1.7 1.7 0 0 0 1.1-1.5 1.7 1.7 0 0 0-1.1-1.5l-.2-.1 1.7-2.9.2.1a1.7 1.7 0 0 0 1.9-.3l.1-.1h3.4l.1.2a1.7 1.7 0 0 0 1.5 1.1 1.7 1.7 0 0 0 1.5-1.1l.1-.2h3.4l.1.2a1.7 1.7 0 0 0 1.9.3l.2-.1 1.7 2.9-.1.1a1.7 1.7 0 0 0-.3 1.9l.1.2v3.4l-.2.1Z"
  ),
  adjustments: makeIcon(
    "M4 21v-7 M4 10V3 M12 21v-9 M12 8V3 M20 21v-5 M20 12V3 M2 14h4 M10 8h4 M18 16h4"
  ),

  // Networking & Network Management
  network: makeIcon(
    "M12 5v6 M5 19h14 M12 11 5 19 M12 11l7 8 M12 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z M5 16a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z M19 16a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"
  ),
  router: makeIcon(
    "M3 10h18v9H3z M7 14h.01 M11 14h.01 M15 14h.01 M8 10V6 M16 10V6 M6 6h12"
  ),
  wifi: makeIcon(
    "M5 12.5a11 11 0 0 1 14 0 M8.5 16a5.5 5.5 0 0 1 7 0 M12 20h.01 M2 9a16 16 0 0 1 20 0"
  ),
  "speedboat": makeIcon(
    "M3 15h18l-3 5H6l-3-5Z M7 15V9h10v6 M10 9V5h4v4 M2 21h20"
  ),

  // Cybersecurity & Network Security
  shield: makeIcon(
    "M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"
  ),
  "shield-lock": makeIcon(
    "M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z M9 11h6v5H9z M10 11V9a2 2 0 1 1 4 0v2"
  ),
  "shield-check": makeIcon(
    "M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z M9 12l2 2 4-4"
  ),
  "user-shield": makeIcon(
    "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z M19 12l3 1v3c0 2-1.5 3.5-3 4-1.5-.5-3-2-3-4v-3l3-1Z"
  ),
  lock: makeIcon(
    "M5 11h14v10H5z M8 11V7a4 4 0 1 1 8 0v4"
  ),
  firewall: makeIcon(
    "M3 5h18v14H3z M3 10h18 M3 15h18 M8 5v5 M16 5v5 M12 10v5 M7 15v4 M17 15v4"
  ),
  "scan-eye": makeIcon(
    "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z M3 3h4 M3 3v4 M21 3h-4 M21 3v4 M3 21h4 M3 21v-4 M21 21h-4 M21 21v-4"
  ),
  bug: makeIcon(
    "M8 8h8v9a4 4 0 0 1-8 0V8Z M9 4l3 4 3-4 M3 13h5 M16 13h5 M4 7l4 3 M20 7l-4 3 M4 19l4-3 M20 19l-4-3"
  ),

  // Servers, Storage & IT Infrastructure
  server: makeIcon(
    "M4 4h16v6H4z M4 14h16v6H4z M7 7h.01 M7 17h.01 M11 7h6 M11 17h6"
  ),
  "server-2": makeIcon(
    "M3 4h18v7H3z M3 13h18v7H3z M7 7h.01 M7 16h.01 M11 7h6 M11 16h6"
  ),
  "hard-drive": makeIcon(
    "M3 5h18v14H3z M3 12h18 M7 16h.01 M11 16h.01"
  ),
  database: makeIcon(
    "M12 3c5 0 9 1.3 9 3s-4 3-9 3-9-1.3-9-3 4-3 9-3Z M3 6v12c0 1.7 4 3 9 3s9-1.3 9-3V6 M3 12c0 1.7 4 3 9 3s9-1.3 9-3"
  ),
  cloud: makeIcon(
    "M7 18a5 5 0 0 1-.5-10A7 7 0 0 1 20 10a4 4 0 0 1-1 8H7Z"
  ),
  "cloud-upload": makeIcon(
    "M7 18a5 5 0 0 1-.5-10A7 7 0 0 1 20 10a4 4 0 0 1-1 8H7Z M12 16V10 M9 13l3-3 3 3"
  ),
  "brand-virtualbox": makeIcon(
    "M4 4h16v16H4z M8 8h8v8H8z M4 9H2 M4 15H2 M20 9h2 M20 15h2 M9 4V2 M15 4V2 M9 20v2 M15 20v-2"
  ),

  // CCTV & Surveillance
  camera: makeIcon(
    "M4 7h4l2-3h4l2 3h4a2 2 0 0 1 2 2v10H2V9a2 2 0 0 1 2-2Z M12 10a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"
  ),
  video: makeIcon(
    "M15 10l6-4v12l-6-4 M3 6h12v12H3z"
  ),
  eye: makeIcon(
    "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"
  ),
  "device-mobile": makeIcon(
    "M6 2h12v20H6z M11 18h2"
  ),

  // Software Development
  code: makeIcon(
    "m8 8-4 4 4 4 M16 8l4 4-4 4 M14 4l-4 16"
  ),
  api: makeIcon(
    "M4 7h16 M4 17h16 M7 4v6 M17 14v6 M12 7v10 M9 12h6"
  ),
  smartphone: makeIcon(
    "M6 2h12v20H6z M11 18h2"
  ),
  layout: makeIcon(
    "M3 3h18v18H3z M3 9h18 M9 9v12"
  ),
  transform: makeIcon(
    "M4 7h12l-3-3 M20 17H8l3 3 M16 4l3 3-3 3 M8 14l-3 3 3 3"
  ),
  "git-branch": makeIcon(
    "M6 3v12 M18 9v6 M6 9a6 6 0 0 0 6 6h6 M6 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z M18 7a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z M18 17a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z"
  ),
  apps: makeIcon(
    "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z"
  ),

  // Data Analytics & Business Intelligence
  chart: makeIcon(
    "M3 3v18h18 M7 14l4-4 4 3 6-7"
  ),
  "chart-bar": makeIcon(
    "M3 3v18h18 M7 16v-5 M12 16V6 M17 16v-8"
  ),
  "chart-dots": makeIcon(
    "M3 3v18h18 M7 15h.01 M12 10h.01 M17 6h.01 M7 15l5-5 5-4"
  ),
  activity: makeIcon(
    "M22 12h-4l-3 9L9 3l-3 9H2"
  ),
  table: makeIcon(
    "M3 4h18v16H3z M3 10h18 M9 4v16 M15 4v16"
  ),
  "file-analytics": makeIcon(
    "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M8 17v-3 M12 17v-6 M16 17v-5"
  ),
  "arrows-exchange": makeIcon(
    "M7 7h14l-4-4 M17 17H3l4 4 M17 3l4 4-4 4 M7 13l-4 4 4 4"
  ),
  file: makeIcon(
    "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M8 13h8 M8 17h8"
  ),
  layers: makeIcon(
    "m12 3 9 5-9 5-9-5 9-5Z M3 12l9 5 9-5 M3 16l9 5 9-5"
  ),

  // IT Support & IT Consulting
  phone: makeIcon(
    "M5 3h4l2 5-3 2a15 15 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2C10 21 3 14 3 5a2 2 0 0 1 2-2Z"
  ),
  map: makeIcon(
    "m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z M9 3v15 M15 6v15"
  ),
  coin: makeIcon(
    "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z M16 8c-.5-1-1.5-1.5-3-1.5-2 0-3 1-3 2.5s1 2.5 3 2.5 3 1 3 2.5-1 2.5-3 2.5c-1.5 0-2.5-.5-3-1.5 M13 5v14"
  ),
  checklist: makeIcon(
    "M9 6h12 M9 12h12 M9 18h12 M3 6l1 1 2-2 M3 12l1 1 2-2 M3 18l1 1 2-2"
  ),
  "clipboard-check": makeIcon(
    "M9 4h6a2 2 0 0 1 2 2v1H7V6a2 2 0 0 1 2-2Z M7 7H5v15h14V7h-2 M9 14l2 2 4-4"
  ),
  headset: makeIcon(
    "M4 14v-4a8 8 0 0 1 16 0v4 M4 14a2 2 0 0 0 2 2h2v-6H6a2 2 0 0 0-2 2v2Z M20 14a2 2 0 0 1-2 2h-2v-6h2a2 2 0 0 1 2 2v2Z M16 20h-4"
  ),
  users: makeIcon(
    "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z M22 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75"
  ),
  "device-laptop": makeIcon(
    "M3 5h18v12H3z M2 21h20l-2-4H4l-2 4Z"
  ),
  mail: makeIcon(
    "M3 5h18v14H3z M3 6l9 7 9-7"
  ),
  clock: makeIcon(
    "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z M12 6v6l4 2"
  ),
  zap: makeIcon(
    "m13 2-3 8h7l-6 12 1-9H5l8-11Z"
  ),
  refresh: makeIcon(
    "M20 7v5h-5 M4 17v-5h5 M5.6 9A7 7 0 0 1 18 6l2 6 M4 12l2 6a7 7 0 0 0 12.4-3"
  ),
};


const FeatureIcon = ({ name }: { name: string }) => {
  const Icon = FeatureIconMap[name] ?? FeatureIconMap["default"];
  return <Icon />;
};

// ─── Status badge ─────────────────────────────────────────────────────────────

const statusConfig = {
  live: { label: "Live", bg: "bg-emerald-500/15", text: "text-emerald-400", dot: "bg-emerald-400" },
  "in-progress": { label: "In progress", bg: "bg-amber-500/15", text: "text-amber-400", dot: "bg-amber-400" },
  archived: { label: "Archived", bg: "bg-zinc-500/15", text: "text-zinc-400", dot: "bg-zinc-400" },
};

function StatusBadge({ status }: { status: ServiceProject["status"] }) {
  const cfg = statusConfig[status];
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${cfg.bg} ${cfg.text}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
      {cfg.label}
    </span>
  );
}

// ─── Project Card ─────────────────────────────────────────────────────────────

function ProjectCard({ project, accentColor }: { project: ServiceProject; accentColor: string }) {
  return (
    <div
      className="group flex flex-col rounded-2xl border border-border bg-card p-6 hover:border-primary/30 transition-all duration-300 hover:-translate-y-1"
      style={{ "--accent": accentColor } as React.CSSProperties}
    >
      {/* Top row: year + status */}
      <div className="flex items-center justify-between mb-4">
        <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
          <CalendarIcon />
          {project.year}
        </span>
        <StatusBadge status={project.status} />
      </div>

      {/* Title */}
      <h3 className="text-base font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-200">
        {project.title}
      </h3>

      {/* Description */}
      <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-4">
        {project.description}
      </p>

      {/* Tech tags */}
      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="px-2 py-0.5 rounded-md text-xs font-medium"
            style={{ background: `${accentColor}18`, color: accentColor }}
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="flex items-center gap-3 mt-auto pt-4 border-t border-border">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors duration-150"
          >
            <GithubIcon />
            View on GitHub
          </a>
        )}
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium ml-auto"
            style={{ color: accentColor }}
          >
            Live demo
            <ExternalLinkIcon />
          </a>
        )}
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function ServicePage() {
  const { serviceName } = useParams<{ serviceName: string }>();
  const navigate = useNavigate();
  const service = serviceName ? getServiceData(serviceName) : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [serviceName]);

  if (!service) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6 text-center px-4">
        <div
          className="text-7xl font-bold"
          style={{ background: "var(--gradient-primary)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
        >
          404
        </div>
        <h1 className="text-2xl font-semibold text-foreground">Service not found</h1>
        <p className="text-muted-foreground max-w-sm">
          The service you're looking for doesn't exist. Browse all our services below.
        </p>
        <Link
          to="/services"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium transition-all duration-200 hover:opacity-90"
          style={{ background: "var(--gradient-primary)", color: "#fff" }}
        >
          <ArrowLeft />
          Back to Services
        </Link>
      </div>
    );
  }

  const HeroIcon = HeroIcons[service.heroIcon] ?? HeroIcons["shield-lock"];

  return (
    <div className="min-h-screen bg-background">

      {/* ── Back Nav ─────────────────────────────────────────────────────────── */}
      <div className="container-custom pt-6 pb-2">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 group"
        >
          <span className="group-hover:-translate-x-1 transition-transform duration-200">
            <ArrowLeft />
          </span>
          Back
        </button>
      </div>

      {/* ── Hero ─────────────────────────────────────────────────────────────── */}
      <section className="relative section-padding overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full opacity-20 blur-3xl"
          style={{ background: `radial-gradient(ellipse, ${service.accentColor} 0%, transparent 70%)` }}
        />
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div
              className="inline-flex items-center justify-center w-20 h-20 rounded-2xl mb-6 animate-fade-in"
              style={{
                background: `linear-gradient(135deg, ${service.accentColor}22 0%, ${service.accentColor}44 100%)`,
                border: `1.5px solid ${service.accentColor}55`,
                color: service.accentColor,
              }}
            >
              <HeroIcon />
            </div>
            <p className="text-xs font-semibold uppercase tracking-widest mb-3 animate-fade-in" style={{ color: service.accentColor, animationDelay: "0.05s" }}>
              Corehex Solutions
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-4 animate-fade-up" style={{ animationDelay: "0.1s" }}>
              {service.title}
            </h1>
            <p
              className="text-xl sm:text-2xl font-medium mb-6 animate-fade-up"
              style={{ animationDelay: "0.15s", background: "var(--gradient-primary)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
            >
              {service.tagline}
            </p>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-fade-up" style={{ animationDelay: "0.2s" }}>
              {service.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10 animate-fade-up" style={{ animationDelay: "0.25s" }}>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-sm font-semibold transition-all duration-200 hover:opacity-90 hover:-translate-y-0.5"
                style={{ background: "var(--gradient-primary)", color: "#fff" }}
              >
                Get a Free Consultation
                <ArrowRight />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-sm font-semibold border transition-all duration-200 hover:bg-secondary"
                style={{ borderColor: "hsl(var(--border))", color: "hsl(var(--foreground))" }}
              >
                All Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Features Grid ─────────────────────────────────────────────────────── */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: service.accentColor }}>
              What's included
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              Everything you need, nothing you don't
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.features.map((feature, idx) => (
              <div
                key={idx}
                className="glass-card rounded-2xl p-6 hover-lift group animate-fade-up"
                style={{ animationDelay: `${idx * 0.05}s` }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-colors duration-200"
                  style={{ background: `${service.accentColor}18`, color: service.accentColor, border: `1px solid ${service.accentColor}30` }}
                >
                  <FeatureIcon name={feature.icon} />
                </div>
                <h3 className="text-base font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Projects Showcase (software-development only) ──────────────────────── */}
      {false && service.projects && service.projects.length > 0 && (
        <section className="section-padding">
          <div className="container-custom">
            {/* Section header */}
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: service.accentColor }}>
                  Our work
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
                  Projects we've shipped
                </h2>
                <p className="text-muted-foreground mt-2 max-w-lg">
                  Real software delivered for real businesses — from internal tools to customer-facing platforms.
                </p>
              </div>
              <a
                href="https://github.com/corehexsolutions"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium border transition-all duration-200 hover:bg-secondary"
                style={{ borderColor: "hsl(var(--border))", color: "hsl(var(--foreground))" }}
              >
                <GithubIcon />
                GitHub profile
                <ExternalLinkIcon />
              </a>
            </div>

            {/* Project cards grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {service.projects.map((project, idx) => (
                <div key={idx} className="animate-fade-up" style={{ animationDelay: `${idx * 0.06}s` }}>
                  <ProjectCard project={project} accentColor={service.accentColor} />
                </div>
              ))}
            </div>

            {/* Bottom note */}
            <p className="text-center text-sm text-muted-foreground mt-10">
              Some projects are under NDA and not publicly listed.{" "}
              <Link to="/contact" className="underline underline-offset-4 hover:text-foreground transition-colors">
                Ask us about our full portfolio.
              </Link>
            </p>
          </div>
        </section>
      )}

      {/* ── Process ───────────────────────────────────────────────────────────── */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: service.accentColor }}>
                How we work
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Our process</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {service.process.map((step, idx) => (
                <div
                  key={idx}
                  className="glass-card rounded-2xl p-6 flex gap-5 animate-fade-up"
                  style={{ animationDelay: `${idx * 0.07}s` }}
                >
                  <div
                    className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                    style={{
                      background: `linear-gradient(135deg, ${service.accentColor}33, ${service.accentColor}66)`,
                      color: service.accentColor,
                      border: `1.5px solid ${service.accentColor}55`,
                    }}
                  >
                    {String(step.step).padStart(2, "0")}
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-foreground mb-1">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Benefits ──────────────────────────────────────────────────────────── */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div
              className="rounded-3xl p-8 sm:p-12"
              style={{
                background: `linear-gradient(135deg, ${service.accentColor}0d 0%, ${service.accentColor}1a 100%)`,
                border: `1px solid ${service.accentColor}30`,
              }}
            >
              <div className="text-center mb-10">
                <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: service.accentColor }}>
                  Why it matters
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-foreground">What you gain</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-start gap-3 animate-fade-up" style={{ animationDelay: `${idx * 0.05}s` }}>
                    <div
                      className="shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-0.5"
                      style={{ background: service.accentColor, color: "#fff" }}
                    >
                      <CheckIcon />
                    </div>
                    <span className="text-sm sm:text-base text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────────────── */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <div
              className="rounded-3xl p-10 sm:p-14 relative overflow-hidden"
              style={{ background: "var(--gradient-card)", border: "1px solid hsl(var(--border))" }}
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-30"
                style={{ background: `radial-gradient(ellipse at 50% 0%, ${service.accentColor}44 0%, transparent 60%)` }}
              />
              <div className="relative z-10">
                <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">{service.cta.heading}</h2>
                <p className="text-base text-muted-foreground mb-8 max-w-lg mx-auto">{service.cta.subtext}</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-sm font-semibold transition-all duration-200 hover:opacity-90 hover:-translate-y-0.5"
                    style={{ background: "var(--gradient-primary)", color: "#fff" }}
                  >
                    Let's Talk
                    <ArrowRight />
                  </Link>
                  <Link
                    to="/services"
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-sm font-semibold border transition-all duration-200 hover:bg-secondary"
                    style={{ borderColor: "hsl(var(--border))", color: "hsl(var(--foreground))" }}
                  >
                    Explore Other Services
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}