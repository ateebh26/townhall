import IssueCard from "@/components/issueCard";
import { issues } from "@/data/issues"

export default function Page() {
  return (
    <main className="flex flex-col gap-4 p-5 max-w-3xl mx-auto w-full">
      <h1 className="text-3xl text-center">Welcome to the issues page!</h1>
      <h2 className="text-center">
        Think of this as the heart of TownHall. Here you're able to go through issues at a glance, vote on
        issues you might support, and see replies from representatives of your cohort! Everything is anonymous,
        so don't be shy to suggest something you believe in!
      </h2>

      <div className="py-1 flex flex-col gap-4">

        {
          //when you do a map you have to remember to assign a key, otherwise javascript really doesn't like it
          issues.map((issue) => (
            <IssueCard key={issue.id} issue={issue} />
          ))}
      </div>
    </main>
  );
}