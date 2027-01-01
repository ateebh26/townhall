import { Reply } from "@/types/reply";

export default function ReplyPage({ reply }: { reply: Reply }) {

    const rawDate = reply.createdAt
    const dateObj = new Date(rawDate);

    return (
        <div>
            <div className="rounded-xl border border-gray-500 bg-gray-900 p-5 flex flex-col gap-3">
                <div className="flex gap-3 items-center">
                    <h1 className="text-xl">{reply.author}</h1>
                </div>
                <p>Published: {dateObj.toLocaleDateString()}</p>
                <p>{reply.body}</p>
            </div>
        </div>
    );
}