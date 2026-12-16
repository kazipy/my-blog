import {NextResponse} from "next/server";
import {createPostSchema,postsSchema} from "@/lib/schema";
import {getPosts,insertPost} from "@/lib/posts";
export async function GET(){try{return NextResponse.json(postsSchema.parse(await getPosts()));}catch{return NextResponse.json({error:"Unable to load posts."},{status:500});}}
export async function POST(request:Request){try{const body:unknown=await request.json();const parsed=createPostSchema.safeParse(body);if(!parsed.success)return NextResponse.json({error:"Invalid post data.",details:parsed.error.flatten()},{status:400});return NextResponse.json(await insertPost(parsed.data),{status:201});}catch{return NextResponse.json({error:"Unable to create the post."},{status:500});}}