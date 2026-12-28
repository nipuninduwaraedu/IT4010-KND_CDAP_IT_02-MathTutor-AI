import DashboardPage from "@/components/boilerplate/DashboardPage";

// TODO: <owner> - teacher module owner: wire class results here.
export default function TeacherDashboardPage() {
  return (
    <DashboardPage
      title="Teacher dashboard"
      description="Review class results and common misconceptions."
      cards={[
        { title: "Class results", description: "Results for each class and assessment. TODO: <owner>" },
        { title: "Common misconceptions", description: "Misconceptions that appear most often. TODO: <owner>" },
      ]}
    />
  );
}
