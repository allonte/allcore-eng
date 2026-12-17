import PillarServicePage from "@/components/PillarServicePage";
import cctvImage from "@/assets/codalink/cctv-surveillance.webp";

export default function SecuritySolutions() {
  return (
    <PillarServicePage
      title="CCTV & surveillance"
      eyebrow="Security solutions"
      description="CCTV & surveillance systems"
      number="02"
      image={cctvImage}
      imageAlt="Two CCTV cameras mounted on a security pole"
      imagePosition="object-[center_28%]"
      accent="amber"
    />
  );
}
