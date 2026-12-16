"use server";
import {revalidatePath} from "next/cache";
import {createPostSchema} from "./schema";
import {insertPost} from "./posts";
export async function createPostAction(formData:FormData){
 const parsed=createPostSchema.safeParse({title:formData.get("title"),content:formData.get("content")});
 if(!parsed.success)return {success:false as const,error:parsed.error.issues[0]?.message??"Invalid post."};
 try{await insertPost(parsed.data);revalidatePath("/posts");return {success:true as const};}
 catch{return {success:false as const,error:"The post could not be saved. Please try again."};}
}