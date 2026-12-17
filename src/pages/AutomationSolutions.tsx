import { Workflow } from "lucide-react";
import PillarServicePage from "@/components/PillarServicePage";

export default function AutomationSolutions() {
  return (
    <PillarServicePage
      title="Automation"
      eyebrow="Automation solutions"
      description="Gate automation & access control"
      number="03"
      icon={Workflow}
      accent="aqua"
    />
  );
}
