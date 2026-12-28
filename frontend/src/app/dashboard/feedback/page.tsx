import DashboardPage from "@/components/boilerplate/DashboardPage";

// TODO: <owner> - feedback module owner: connect the feedback engine here.
export default function FeedbackDashboardPage() {
  return (
    <DashboardPage
      title="Feedback"
      description="Explanations generated for detected misconceptions."
      cards={[
        { title: "Explanation", description: "Feedback text for the learner. TODO: <owner>" },
        { title: "Hints", description: "Hints that guide the next step. TODO: <owner>" },
      ]}
    />
  );
}
