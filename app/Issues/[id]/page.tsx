//using export const instant and not suspense because everything in this page really does depend on the data being ready
export const instant = false;

import IssuePage from "@/components/issuePage";
import ReplyPage from "@/components/replyPage";

import mapIssue from "@/lib/mappers/mapIssue";
import mapReply from "@/lib/mappers/mapReply";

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

    const [{data: issue, error: issueError}, {data: replies, error: repliesError}] = await Promise.all([
        supabase.from('issues').select().eq("id", id).maybeSingle(),
        supabase.from('replies').select().eq("issue_id", id).order("id")
    ])

    if(issueError) {throw new Error(`Issue fetching failed ${issueError.message}`)}
    if(repliesError) {throw new Error(`Reply fetching failed ${repliesError.message}`)}

    if(!issue) {notFound();}

    const mappedIssue = mapIssue(issue) 
    const mappedReplies = replies.map(mapReply)

    if(mappedReplies.length === 0) {
        return (
            <main className="flex flex-col gap-4 p-5 max-w-5xl mx-auto w-full">
                <IssuePage issue={mappedIssue} />
                <h1 className="text-3xl py-5">Sorry! Currently there are no representative responses to display.</h1>
            </main>
        );
    } else {
        return(
            <main className="flex flex-col gap-4 p-5 max-w-5xl mx-auto w-full">
                <IssuePage issue={mappedIssue} />
                <h1 className="text-3xl py-5">Representative Responses</h1>

                <div className="flex flex-col gap-4 max-w-3xl">
                {mappedReplies.map((reply) => (
                    <ReplyPage key={reply.id} reply={reply} /> 
                ))}
                </div>
            </main>
        );
    }
}