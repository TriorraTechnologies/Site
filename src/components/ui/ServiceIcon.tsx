import {
  BrainCircuit,
  Cloud,
  Code2,
  Compass,
  Globe,
  Layers,
  Smartphone,
  Workflow,
} from "lucide-react";
import type { ServiceIconKey } from "@/lib/data/services";

export function ServiceIcon({
  icon,
  className = "h-5 w-5",
}: {
  icon: ServiceIconKey | string;
  className?: string;
}) {
  switch (icon) {
    case "brain":
      return <BrainCircuit className={className} aria-hidden="true" />;
    case "code":
      return <Code2 className={className} aria-hidden="true" />;
    case "globe":
      return <Globe className={className} aria-hidden="true" />;
    case "smartphone":
      return <Smartphone className={className} aria-hidden="true" />;
    case "layers":
      return <Layers className={className} aria-hidden="true" />;
    case "cloud":
      return <Cloud className={className} aria-hidden="true" />;
    case "workflow":
      return <Workflow className={className} aria-hidden="true" />;
    case "compass":
      return <Compass className={className} aria-hidden="true" />;
    default:
      return <Code2 className={className} aria-hidden="true" />;
  }
}
