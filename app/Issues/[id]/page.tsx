//you need export const instant = false for asynch stuff otherwise next.js gets real whiny. Idk why. 
export const instant = false;

import IssuePage from "@/components/issuePage";
import ReplyPage from "@/components/replyPage";
import { issues } from "@/data/issues";
import { replies } from "@/data/replies";
import { notFound } from 'next/navigation';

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

    //in theory unless im stupid this should give us a new array containing all the relevant replies that should then render
    const relevantReplies = replies.filter(reply => reply.issueId === id)
    console.log(relevantReplies)


    if (idIndex === -1) {
        notFound();
    } else if (idIndex != -1 && relevantReplies.length === 0) {
        return (
            <main className="flex flex-col gap-4 p-5 max-w-5xl mx-auto w-full">
                <IssuePage issue={issues[idIndex]} />
                <h1 className="text-3xl py-5">Sorry! Currently there are no representative responses to display.</h1>
            </main>
        );
    } else {
        return(
            <main className="flex flex-col gap-4 p-5 max-w-5xl mx-auto w-full">
                <IssuePage issue={issues[idIndex]} />
                <h1 className="text-3xl py-5">Representative Responses</h1>

                <div className="flex flex-col gap-4 max-w-3xl">
                {relevantReplies.map((reply) => (
                    <ReplyPage key={reply.id} reply={reply} /> 
                ))}
                </div>
            </main>
        );
    }
}