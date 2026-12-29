//you need export const instant = false for asynch stuff otherwise next.js gets real whiny. Idk why. 
export const instant = false;

import IssuePage from "@/components/issuePage";
import ReplyPage from "@/components/replyPage";

//import { issues } from "@/data/issues";
// import { replies } from "@/data/replies";
import { notFound } from 'next/navigation';

import { createClient } from "../../../utils/supabase/server"
import { cookies } from "next/headers"

export default async function Page(
    //basically telling the program that params is some object that is promised to have the structure we show here
    { params }: { params: Promise<{ id: string }> }) {

    //define a variable and tell it to wait 
    const { id } = await params;

    const cookieStore = await cookies();
    const supabase = createClient(cookieStore)

    const { data: issues } = await supabase.from('issues').select()
    const { data: replies } = await supabase.from('replies').select()
    
    const idIndex = issues?.findIndex(issue => issue.id === id);

    //in theory unless im stupid this should give us a new array containing all the relevant replies that should then render
    const relevantReplies = replies?.filter(reply => reply.issue_id === id)

    if (idIndex === -1) {
        notFound();
    } else if (idIndex != -1 && relevantReplies?.length === 0 && issues != null && idIndex != undefined) {
        return (
            <main className="flex flex-col gap-4 p-5 max-w-5xl mx-auto w-full">
                <IssuePage issue={issues[idIndex]} />
                <h1 className="text-3xl py-5">Sorry! Currently there are no representative responses to display.</h1>
            </main>
        );
    } else if (issues != null && idIndex != undefined) {
        return(
            <main className="flex flex-col gap-4 p-5 max-w-5xl mx-auto w-full">
                <IssuePage issue={issues[idIndex]} />
                <h1 className="text-3xl py-5">Representative Responses</h1>

                <div className="flex flex-col gap-4 max-w-3xl">
                {relevantReplies?.map((reply) => (
                    <ReplyPage key={reply.id} reply={reply} /> 
                ))}
                </div>
            </main>
        );
    }
}