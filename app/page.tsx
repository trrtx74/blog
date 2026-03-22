import { getAllPosts } from "@/lib/posts";
import { PostCard } from "@/app/components/PostCard";

export default function Home() {
  const posts = getAllPosts();

  return (
    <main className="home-page">
      <h1 className="home-page__heading">Posts</h1>
      {posts.length === 0 ? (
        <p className="home-page__empty">No posts yet.</p>
      ) : (
        <ul className="post-list">
          {posts.map((post) => (
            <li key={post.slug}>
              <PostCard post={post} />
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
