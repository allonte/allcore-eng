import { ShieldCheck } from "lucide-react";
import PillarServicePage from "@/components/PillarServicePage";

export default function SecuritySolutions() {
  return (
    <PillarServicePage
      title="Security"
      eyebrow="Security solutions"
      description="CCTV & surveillance systems"
      number="02"
      icon={ShieldCheck}
      accent="amber"
    />
  );
}
