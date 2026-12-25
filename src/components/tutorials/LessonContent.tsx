import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import rehypeHighlight from "rehype-highlight";
import rehypeKatex from "rehype-katex";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import "katex/dist/katex.min.css";
import type { ComponentProps, ReactNode } from "react";
import CheckpointQuiz from "@/components/tutorials/CheckpointQuiz";
import { mediaPath, type Lesson } from "@/lib/tutorials";

function LessonTable(props: ComponentProps<"table">) {
  return (
    <div className="lesson-table-scroll" role="region" aria-label="Lesson table" tabIndex={0}>
      <table {...props} />
    </div>
  );
}

function Callout({ children, title = "Note" }: { children: ReactNode; title?: string }) {
  return <aside className="lesson-callout"><strong>{title}</strong><div>{children}</div></aside>;
}

export default async function LessonContent({ lesson, courseId }: { lesson: Lesson; courseId: string }) {
  const { default: Content } = await evaluate(lesson.source, {
    ...runtime,
    remarkPlugins: [remarkGfm, remarkMath],
    rehypePlugins: [rehypeKatex, rehypeHighlight],
  });

  function LessonImage({ src, alt, ...props }: ComponentProps<"img">) {
    const resolved = typeof src === "string" && !/^(?:\/|https?:|data:)/i.test(src)
      ? mediaPath(courseId, src.replace(/^\.\//, ""))
      : src;
    // MDX images can have arbitrary aspect ratios and external sources.
    // eslint-disable-next-line @next/next/no-img-element
    return <img {...props} src={resolved} alt={alt ?? ""} loading="lazy" />;
  }

  return <div className="lesson-prose"><Content components={{ Callout, CheckpointQuiz, img: LessonImage, table: LessonTable }} /></div>;
}
