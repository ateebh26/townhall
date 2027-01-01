import { createClient } from "../../utils/supabase/server"
import { cookies } from "next/headers"

import IssueCard from "@/components/issueCard";

import mapIssue from "@/lib/mappers/mapIssue"

import { Suspense } from "react";

export default function Page() {
  return (
    <main className="flex flex-col gap-4 p-5 max-w-3xl mx-auto w-full">
      <h1 className="text-3xl text-center">Welcome to the issues page!</h1>
      <h2 className="text-center">
        Think of this as the heart of TownHall. Here you're able to go through issues at a glance, vote on
        issues you might support, and see replies from representatives of your cohort! Everything is anonymous,
        so don't be shy to suggest something you believe in!
      </h2>

      <Suspense fallback={<p>loading issues...</p>}>
        <IssuesList />
      </Suspense>
    </main>
  );
}

// keep an async function outside the export default so thank the lord we can use a suspense tag 
// everything needs to be in the suspense tag to work, so this way everything gets there

async function IssuesList() {
  //still not sure what the fuck is this leading part doing 
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore)

  const { data: issues, error } = await supabase.from('issues').select().order('id')

  if(error) {throw new Error(`failed to load issues: ${error.message}`)}

  const mappedIssues = issues.map(mapIssue)

  return (
    <div className="py-1 flex flex-col gap-4">
      {
        mappedIssues?.map((issue) => (
          <IssueCard key={issue.id} issue={issue} />
        ))
      }
    </div>
  )
}