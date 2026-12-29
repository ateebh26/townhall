//note to ateeb this is your TEMPORARY DATA. Not your type you dumbass. 

/*  
id: string;
title: string;
body: string; 
upvotes: number;
status: "open" | "under-review" | "resolved";
createdAt: string; 
*/

import { Issue } from "@/types/issue";

export const issues: Issue[] = [
    {
        id: "001",
        title: "Lab scheduling",
        body: "We need more flexibility.",
        upvotes: 12,
        status: "open",
        createdAt: "2400"
    },
    {
        id: "002",
        title: "I hate my prof",
        body: "Blah blah blah my prof sucks",
        upvotes: 30000,
        status: "under-review",
        createdAt: "1200"
    },
    {
        id: "003",
        title: "I don't enjoy proteins",
        body: "If i have to resolve one more structure...",
        upvotes: 999999999,
        status: "resolved",
        createdAt: "0000"
    },
    {
        id: "004",
        title: "Concerns regarding laboratory scheduling and overlapping assessment deadlines",
        body: "Several students have expressed concerns about the current laboratory schedule, particularly during weeks where multiple midterms, assignments, and presentations are scheduled simultaneously. While we understand that laboratory availability and instructor schedules impose certain constraints, the current arrangement makes it difficult to adequately prepare for assessments while fulfilling our laboratory responsibilities. Some students also have employment, volunteering, and commuting commitments that make last-minute scheduling changes particularly challenging. Would it be possible to communicate laboratory schedules further in advance, or coordinate assessment deadlines between courses to reduce the concentration of academic responsibilities within individual weeks?",
        upvotes: 37,
        status: "under-review",
        createdAt: "2100"
    },
];

