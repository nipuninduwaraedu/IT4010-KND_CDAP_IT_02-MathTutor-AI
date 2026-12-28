import DashboardPage from "@/components/boilerplate/DashboardPage";

// TODO: <owner> - knowledge module owner: load the Geometry concept and misconception framework here.
export default function KnowledgeDashboardPage() {
  return (
    <DashboardPage
      title="Knowledge framework"
      description="Geometry concepts and the misconceptions linked to them."
      cards={[
        { title: "Geometry concepts", description: "Concept list from the knowledge base. TODO: <owner>" },
        { title: "Misconceptions", description: "Misconceptions mapped to each concept. TODO: <owner>" },
      ]}
    />
  );
}
