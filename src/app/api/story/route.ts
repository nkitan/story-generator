import { addInput } from "@/controllers/stories";
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth-options"

export async function POST(req: NextRequest) {
    const session = await getServerSession(authOptions)
    if (session) {
        try {
            const { storyId, input } = await req.json();
            const data = await addInput(storyId, input);
            if (data.message) {
                return NextResponse.json({ message: "Successfully Created Story Draft" }, { status: 200, statusText: "SUCCESS" });
            }
        } catch (err: any) {
            return NextResponse.json({ message: "Failed To Create Story Draft" }, { status: 500, statusText: "ERRORED" });
        }
    }

    return NextResponse.json(
        { error: "You must be signed in to view the protected content on this page." },
        { status: 401 }
    );
}
