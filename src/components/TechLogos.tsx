import {
  siCloudinary,
  siCloudflare,
  siCss,
  siDjango,
  siDocker,
  siExpress,
  siFastapi,
  siFigma,
  siFramer,
  siGit,
  siGithub,
  siGooglegemini,
  siHtml5,
  siJavascript,
  siJsonwebtokens,
  siLinux,
  siN8n,
  siNestjs,
  siNetlify,
  siNextdotjs,
  siNginx,
  siNodedotjs,
  siNvidia,
  siOllama,
  siPm2,
  siPostgresql,
  siPrisma,
  siPython,
  siQt,
  siRazorpay,
  siReact,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siUbuntu,
  siVercel,
  siVite,
  type SimpleIcon,
} from "simple-icons";
import { Blocks, BrainCircuit, MessageSquare, Server, ShoppingBag } from "lucide-react";

const SIMPLE_ICON_MAP: Record<string, SimpleIcon> = {
  typescript: siTypescript,
  javascript: siJavascript,
  nextjs: siNextdotjs,
  react: siReact,
  tailwind: siTailwindcss,
  html5: siHtml5,
  css3: siCss,
  nodejs: siNodedotjs,
  postgresql: siPostgresql,
  prisma: siPrisma,
  jwt: siJsonwebtokens,
  razorpay: siRazorpay,
  cloudinary: siCloudinary,
  docker: siDocker,
  ubuntu: siUbuntu,
  linux: siLinux,
  nginx: siNginx,
  pm2: siPm2,
  vercel: siVercel,
  netlify: siNetlify,
  cloudflare: siCloudflare,
  git: siGit,
  github: siGithub,
  python: siPython,
  pyqt6: siQt,
  express: siExpress,
  nestjs: siNestjs,
  fastapi: siFastapi,
  django: siDjango,
  supabase: siSupabase,
  vite: siVite,
  framer: siFramer,
  gemini: siGooglegemini,
  figma: siFigma,
  ollama: siOllama,
  nvidia: siNvidia,
  n8n: siN8n,
};

export function TechLogoIcon({
  iconKey,
  className = "h-4 w-4",
}: {
  iconKey: string;
  className?: string;
}) {
  const icon = SIMPLE_ICON_MAP[iconKey];

  if (icon) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
        aria-hidden="true"
      >
        <path d={icon.path} />
      </svg>
    );
  }

  switch (iconKey) {
    case "contabo":
      return <Server className={className} aria-hidden="true" />;
    case "gokwik":
      return <ShoppingBag className={className} aria-hidden="true" />;
    case "msg91":
      return <MessageSquare className={className} aria-hidden="true" />;
    case "blockchain":
      return <Blocks className={className} aria-hidden="true" />;
    default:
      return <BrainCircuit className={className} aria-hidden="true" />;
  }
}
