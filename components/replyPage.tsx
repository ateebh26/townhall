import { Reply } from "@/types/reply";

export default function ReplyPage({ reply }: { reply: Reply }) {
    return (
        <main>
            <div className="rounded-xl border border-gray-500 bg-gray-900 p-5 flex flex-col gap-3">
                <div className="flex gap-3 items-center">
                    <h1 className="text-xl">{reply.author}</h1>
                </div>
                <h1>{reply.body}</h1>
            </div>
        </main>
    );
}