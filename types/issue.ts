//Note to future ateeb: this is THE TYPE. aka not your data you dumbass

// You must use export to reference in issues.ts, otherwise well issues.ts is blind to the other 

export type Issue = {
    id: string;
    title: string;
    body: string; 
    upvotes: number;
    status: "open" | "under-review" | "resolved";
    createdAt: string;
}