import {Suspense} from "react";
import PostsClient from "../components/PostsClient";
export default function PostsPage(){return <main><h1>My Blog - Posts</h1><p>Welcome to my blog!</p><Suspense fallback={<p role="status">Loading posts section…</p>}><PostsClient/></Suspense></main>;}