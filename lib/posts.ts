import "server-only";
import {randomUUID} from "node:crypto";
import {db,initializeDatabase} from "./db";
import {postSchema,postsSchema,type CreatePostInput,type Post} from "./schema";
export async function getPosts():Promise<Post[]>{await initializeDatabase();const r=await db.execute("SELECT id,title,content FROM posts ORDER BY created_at DESC,rowid DESC");return postsSchema.parse(r.rows);}
export async function getPostById(id:string):Promise<Post|null>{await initializeDatabase();const r=await db.execute({sql:"SELECT id,title,content FROM posts WHERE id=?",args:[id]});return r.rows[0]?postSchema.parse(r.rows[0]):null;}
export async function insertPost(input:CreatePostInput):Promise<Post>{await initializeDatabase();const post=postSchema.parse({id:randomUUID(),...input});await db.execute({sql:"INSERT INTO posts(id,title,content) VALUES(?,?,?)",args:[post.id,post.title,post.content]});return post;}