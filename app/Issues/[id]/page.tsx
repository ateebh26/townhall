//you need export const instant = false for asynch stuff otherwise next.js gets real whiny. Idk why. 
export const instant = false; 

import IssueCard from "@/components/issueCard";
import { issues } from "@/data/issues"
import { notFound } from 'next/navigation'

export default async function Page(
    //basically telling the program that params is some object that is promised to have the structure we show here
    { params }: { params: Promise<{ id: string }> }) {
    
    //define a variable and tell it to wait 
    const { id } = await params;
    
    /*
    okay so the first part is pretty obvious but issue => issue.id === id can be kinda confusing for me 
    basically when you write this the program is passing through each element of issues into this function, which has a 
    parameter of "issue" 

    So because issue is recieving the individual element of issues it must have an id which we can access, which I can then 
    compare the current indexed issue that's being checked (issue.id) against my desired issue id (id)
    */
    const idIndex = issues.findIndex(issue => issue.id === id);

    //ternary, because findIndex returns -1 if it can't find something this is a clean enough check. Though i want to expand...
    return idIndex === -1 ? notFound() : <IssueCard issue={issues[idIndex]} />;
}