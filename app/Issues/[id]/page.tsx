export const instant = false; 
import IssueCard from "@/components/issueCard";
import { issues } from "@/data/issues"
import { notFound } from 'next/navigation'

export default async function Page(
    { params }: { params: Promise<{ id: string }> }) {
    
    const { id } = await params;
    
    const idIndex = issues.findIndex(issue => issue.id === id);

    return idIndex === -1 ? notFound() : <IssueCard issue={issues[idIndex]} />;
}