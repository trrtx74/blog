import { compileMDX } from "next-mdx-remote/rsc";
import { mdxComponents } from "@/app/components/mdx";

export async function renderMdx(source: string) {
  const { content, frontmatter } = await compileMDX({
    source,
    components: mdxComponents,
    options: {
      parseFrontmatter: true,
    },
  });

  return { content, frontmatter };
}
