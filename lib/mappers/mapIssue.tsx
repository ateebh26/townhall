//short script to map database results onto issues 

import { Database } from "@/types/database.types";
import { Issue } from "@/types/issue";

type IssueRow = Database["public"]["Tables"]["issues"]["Row"];

export default function mapIssue(row: IssueRow): Issue { 
        const issue: Issue = {
          id: row.id,
          title: row.title,
          body: row.body,
          upvotes: row.upvotes,
          status: row.status,
          createdAt: row.created_at
        };
        
        return issue
}

