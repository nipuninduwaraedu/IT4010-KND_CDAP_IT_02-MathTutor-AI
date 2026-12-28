import DashboardPage from "@/components/boilerplate/DashboardPage";

// TODO: <owner> - recommendation module owner: connect backend/recommendation here.
// The existing Remedial Practice page at /recommendation is not changed by this boilerplate.
export default function RecommendationsDashboardPage() {
  return (
    <DashboardPage
      title="Recommendations"
      description="Remedial practice suggested from detected misconceptions."
      cards={[
        { title: "Suggested resources", description: "Practice items for the learner. TODO: <owner>" },
        { title: "Learning focus", description: "Concepts to revisit next. TODO: <owner>" },
      ]}
    />
  );
}
