import Link from "next/link";
import { Issue } from "../types/issue"

/*
when we do {issue} : {issue: Issue} the idea is that the first part is just object destructing. Then we're telling the 
destructured prop that there's an property named issue that has a type named issue
*/ 

export default function IssueCard({issue} : {issue: Issue}) {
    
    const rawDate = issue.createdAt
    const dateObj = new Date(rawDate);

    return (
        <div className="rounded-xl border border-gray-700 bg-gray-800 p-5 flex flex-col gap-3 shadow-xl/30 shadow-gray-700">
            <div className="flex justify-between items-center"> 
                <p>Issue #{issue.id}</p>

                <div className="border border-gray-500 bg-gray-600 rounded-xl p-1.5">
                    <p>{issue.status}</p>
                </div>
            </div>

            <h2 className="text-2xl">{issue.title}</h2>
            <p>Published: {dateObj.toLocaleDateString()}</p>
            <p className="line-clamp-3">{issue.body}</p>

            <div className="flex justify-between items-center"> 
                <p>⬆{issue.upvotes.toString()}</p>
                <Link href={`../Issues/${encodeURIComponent(issue.id)}`}>Open issue</Link>
            </div>
        </div>
    );
}