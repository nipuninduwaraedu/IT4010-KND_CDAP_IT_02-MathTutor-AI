import DashboardPage from "@/components/boilerplate/DashboardPage";

// TODO: <owner> - student module owner: wire the upload, result and feedback flow here.
export default function StudentDashboardPage() {
  return (
    <DashboardPage
      title="Student dashboard"
      description="Upload your answer, then see your result and feedback."
      cards={[
        { title: "Upload answer", description: "Submit a handwritten or typed answer. TODO: <owner>" },
        { title: "Latest result", description: "Your most recent marked answer. TODO: <owner>" },
        { title: "Feedback", description: "Explanations for any misconceptions found. TODO: <owner>" },
      ]}
    />
  );
}
