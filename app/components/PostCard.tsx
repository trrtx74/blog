import Link from "next/link";
import type { PostMeta } from "@/lib/posts";

export function PostCard({ post }: { post: PostMeta }) {
  return (
    <Link href={`/posts/${post.slug}`} className="post-card">
      <article>
        <time className="post-card__date">{post.date}</time>
        <h2 className="post-card__title">{post.title}</h2>
        {post.description && (
          <p className="post-card__desc">{post.description}</p>
        )}
      </article>
    </Link>
  );
}
