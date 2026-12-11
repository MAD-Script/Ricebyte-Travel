export const metadata = {
  title: "RICE BYTE · China 2026",
  description:
    "Travel itinerary, passenger groups, maps, and practical information for the RiceByte Robotics China competition trip.",
};

export default function ChinaTravelGuide() {
  return (
    <iframe
      className="travel-guide-frame"
      src="/china-2026/index.html"
      title="RiceByte Robotics China 2026 travel guide"
    />
  );
}
