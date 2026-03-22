import { getPostBySlug, getAllPosts } from "@/lib/posts";
import { renderMdx } from "@/lib/mdx";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  return {
    title: post.title,
    description: post.description,
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  const { content } = await renderMdx(post.content);

  return (
    <main className="post-page">
      <header className="post-page__header">
        <time className="post-page__date">{post.date}</time>
        <h1 className="post-page__title">{post.title}</h1>
        {post.description && (
          <p className="post-page__desc">{post.description}</p>
        )}
      </header>
      <div className="prose">{content}</div>
    </main>
  );
}
