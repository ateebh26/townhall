//note to ateeb this is your TEMPORARY DATA. Not your type you dumbass. 

/*  
id: string;
title: string;
body: string; 
upvotes: number;
status: "open" | "under-review" | "resolved";
createdAt: string; 
*/

import { Issue } from "../types/issue";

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
    }
];

