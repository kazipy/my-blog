import "server-only";
import {createClient,type Client} from "@libsql/client";
const g=globalThis as typeof globalThis & {blogDb?:Client};
export const db=g.blogDb??createClient({url:process.env.TURSO_DATABASE_URL??"file:local.db",authToken:process.env.TURSO_AUTH_TOKEN});
if(process.env.NODE_ENV!=="production") g.blogDb=db;
let init:Promise<void>|undefined;
export function initializeDatabase(){
 if(!init) init=(async()=>{
  await db.execute("CREATE TABLE IF NOT EXISTS posts (id TEXT PRIMARY KEY,title TEXT NOT NULL,content TEXT NOT NULL,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)");
  const count=await db.execute("SELECT COUNT(*) AS count FROM posts");
  if(Number(count.rows[0]?.count??0)===0){
   const starter=[["1","My First Blog Post","Welcome to my first blog post. This is where I share my thoughts and experiences."],["2","Learning React and Next.js","I am learning modern frontend development using React and Next.js."],["3","My Journey as a Developer","This post describes my journey and experiences as a software developer."]];
   for(const [id,title,content] of starter) await db.execute({sql:"INSERT INTO posts(id,title,content) VALUES(?,?,?)",args:[id,title,content]});
  }
 })();
 return init;
}