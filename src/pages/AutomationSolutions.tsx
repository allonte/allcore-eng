import PillarServicePage from "@/components/PillarServicePage";
import automationImage from "@/assets/codalink/automation-gate.webp";

export default function AutomationSolutions() {
  return (
    <PillarServicePage
      title="Automation"
      eyebrow="Automation solutions"
      description="Gate automation & access control"
      number="03"
      image={automationImage}
      imageAlt="Sliding gate with an automatic gate motor"
      imagePosition="object-[center_60%]"
      accent="aqua"
    />
  );
}
