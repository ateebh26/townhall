import IssueCard from "@/components/issueCard";
import { issues } from "@/data/issues"

export default function IssuePage() {
  return (
      <main className="flex flex-col gap-4 p-5 max-w-4xl mx-auto w-full">
        {issues.map((issue) => (
          <IssueCard key={issue.id} issue={issue} />
        ))}
      </main>
  );
}