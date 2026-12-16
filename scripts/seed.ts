import {initializeDatabase,db} from "../lib/db";
async function main(){await initializeDatabase();const r=await db.execute("SELECT id,title FROM posts ORDER BY created_at");console.log("Database ready:",r.rows);db.close();}
main().catch(e=>{console.error("Database seed failed:",e);process.exitCode=1;});