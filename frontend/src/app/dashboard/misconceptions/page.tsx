import DashboardPage from "@/components/boilerplate/DashboardPage";

// TODO: <owner> - misconception detection owner: connect the detection service here.
export default function MisconceptionsDashboardPage() {
  return (
    <DashboardPage
      title="Misconception detection"
      description="Detected misconceptions for submitted answers."
      cards={[
        { title: "Detection input", description: "Answer submitted for analysis. TODO: <owner>" },
        { title: "Detected misconceptions", description: "Labels returned by the detector. TODO: <owner>" },
      ]}
    />
  );
}
