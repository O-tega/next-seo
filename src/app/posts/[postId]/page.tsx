import { delay } from "@/lib/utils";
import { BlogPost, BlogPostsResponse } from "@/models/BlogPost";
import { Metadata } from "next";
import { notFound } from "next/navigation";
// import { cache } from "react";

type PageProps = {
  params: Promise<{ postId: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { postId } = await params;
  const response = await fetch(`https://dummyjson.com/posts/${postId}`);
  const post: BlogPost = await response.json();

  return {
    title: post.title,
    description: post.body,
    // openGraph: {
    //   title: post.title,
    //   description: post.body,
    //   url: `https://yourdomain.com/posts/${postId}`,
    //   type: "article",
    //   images:[
    //     {
    //       url: `https://dummyjson.com/posts/${postId}/image`, // Replace with actual image URL if available
    //       width: 800,
    //       height: 600,
    //       alt: post.title,
    //     },
    //   ]
    // },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.body,
    },
  };
}

// Note if you are not using fetch but library such as prisma or react query do this
// const getPost = cache(async (postId: string) => {
//   const response = await fetch(`https://dummyjson.com/posts/${postId}`);
//   return response.json();
// });

export async function generateStaticParams() {
  const response = await fetch("https://dummyjson.com/posts");
  const { posts }: BlogPostsResponse = await response.json();

  return posts
    .map(({ id }) => id.toString())
    .map((postId) => ({
      postId,
    }))
    ?.slice(0, 5);
}

export default async function Page({ params }: PageProps) {
  const { postId } = await params;

  await delay(6000);

  const response = await fetch(`https://dummyjson.com/posts/${postId}`);
  const { title, body }: { title: string; body: string } =
    await response.json();

  if (response.status === 404) {
    notFound();
  }

  return (
    <article className="max-w-prose m-auto space-y-5">
      <h1 className="text-3xl text-center font-bold">{title}</h1>
      <p className="text-lg">{body}</p>
    </article>
  );
}
