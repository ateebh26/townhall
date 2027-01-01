import { Issue } from "@/types/issue";
import Link from "next/link";

export default function IssuePage({issue} : {issue: Issue}) {

    const rawDate = issue.createdAt
    const dateObj = new Date(rawDate);
    
    return (
        <div className="flex flex-col">
            <Link href="/Issues" className="p-2">⬅ Back to issues</Link>
        
            <div className="rounded-xl border border-gray-700 bg-gray-800 p-5 flex flex-col gap-3 shadow-xl/30 shadow-gray-700">
                <div className="flex justify-between items-center"> 
                    <p>Issue #{issue.id}</p>

                        <div className="border border-gray-500 bg-gray-600 rounded-xl p-1.5">
                            <p>{issue.status}</p>
                        </div>
                </div>

                <h2 className="text-3xl">{issue.title}</h2>
                <hr/> 
                <p className="text-xl">{issue.body}</p>

                <div className="flex justify-between items-center"> 
                    <p>⬆{issue.upvotes.toString()} students support this!</p>
                    <p>Published: {dateObj.toLocaleDateString()}</p>
                </div>
            </div>
        </div>
    );
}