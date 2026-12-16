"use client";
import Link from "next/link";
import {useMutation,useQuery,useQueryClient} from "@tanstack/react-query";
import {useState} from "react";
import {postsSchema,postSchema,createPostSchema,type Post} from "@/lib/schema";
async function fetchPosts():Promise<Post[]>{const r=await fetch("/api/posts");if(!r.ok)throw new Error("Could not fetch blog posts.");const d:unknown=await r.json();return postsSchema.parse(d);}
async function createPost(input:{title:string;content:string}):Promise<Post>{const payload=createPostSchema.parse(input);const r=await fetch("/api/posts",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});const d:unknown=await r.json();if(!r.ok)throw new Error(typeof d==="object"&&d&&"error" in d?String(d.error):"Could not create post.");return postSchema.parse(d);}
export default function PostsClient(){
 const qc=useQueryClient();const [title,setTitle]=useState("");const [content,setContent]=useState("");
 const query=useQuery({queryKey:["posts"],queryFn:fetchPosts});
 const mutation=useMutation({mutationFn:createPost,onSuccess:async()=>{setTitle("");setContent("");await qc.invalidateQueries({queryKey:["posts"]});}});
 return <section><h2>Blog posts</h2>
 {query.isPending&&<p role="status">Loading posts…</p>}
 {query.isError&&<div role="alert"><p>{query.error.message}</p><button onClick={()=>query.refetch()}>Try again</button></div>}
 {query.isSuccess&&query.data.length===0&&<p>No posts yet.</p>}
 {query.isSuccess&&<ul>{query.data.map(p=><li key={p.id}><Link href={`/posts/${p.id}`}>{p.title}</Link><p>{p.content}</p></li>)}</ul>}
 <h2>Create a post</h2><form onSubmit={e=>{e.preventDefault();mutation.mutate({title,content});}}>
 <label htmlFor="post-title">Title</label><input id="post-title" value={title} onChange={e=>setTitle(e.target.value)} required minLength={3} maxLength={120}/>
 <label htmlFor="post-content">Content</label><textarea id="post-content" value={content} onChange={e=>setContent(e.target.value)} required minLength={10} maxLength={10000}/>
 <button type="submit" disabled={mutation.isPending}>{mutation.isPending?"Saving…":"Create post"}</button></form>
 {mutation.isError&&<p role="alert">{mutation.error.message}</p>}{mutation.isSuccess&&<p role="status">Post created successfully.</p>}</section>;
}