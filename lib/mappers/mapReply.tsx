//short script to map database results onto issues 

import { Database } from "@/types/database.types";
import { Reply } from "@/types/reply";

type ReplyRow = Database["public"]["Tables"]["replies"]["Row"];

export default function mapReply(row: ReplyRow): Reply { 
        const reply: Reply = {
          id: row.id,
          issueId: row.issue_id,
          author: row.author,
          body: row.body,
          createdAt: row.created_at
        };
        
        return reply
}

