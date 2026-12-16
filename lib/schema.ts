import { z } from "zod";
export const postSchema=z.object({id:z.string(),title:z.string().min(1),content:z.string().min(1)});
export const postsSchema=z.array(postSchema);
export const createPostSchema=z.object({title:z.string().trim().min(3).max(120),content:z.string().trim().min(10).max(10000)});
export type Post=z.infer<typeof postSchema>;
export type CreatePostInput=z.infer<typeof createPostSchema>;