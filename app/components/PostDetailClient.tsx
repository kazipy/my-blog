"use client";
import Link from "next/link";
import {useQuery} from "@tanstack/react-query";
import {postSchema} from "@/lib/schema";
async function fetchPost(id:string){const r=await fetch(`/api/posts/${encodeURIComponent(id)}`);if(!r.ok)throw new Error(r.status===404?"Post not found.":"Could not load this post.");const d:unknown=await r.json();return postSchema.parse(d);}
export default function PostDetailClient({id}:{id:string}){const q=useQuery({queryKey:["posts",id],queryFn:()=>fetchPost(id)});
 if(q.isPending)return <p role="status">Loading post…</p>;
 if(q.isError)return <section role="alert"><p>{q.error.message}</p><button onClick={()=>q.refetch()}>Try again</button><p><Link href="/posts">Back to posts</Link></p></section>;
 return <article><h1>{q.data.title}</h1><p>{q.data.content}</p><Link href="/posts">Back to Posts</Link></article>;
}