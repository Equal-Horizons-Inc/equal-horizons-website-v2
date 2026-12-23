import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react/ssr";
import { notFound } from "next/navigation";
import Footer from "@/app/Footer";
import { SITE_URL } from "@/app/site-config";
import { pageMetadata } from "@/lib/page-metadata";
import JsonLd from "@/components/JsonLd";
import LessonSidebar from "@/components/tutorials/LessonSidebar";
import LessonContent from "@/components/tutorials/LessonContent";
import CourseBreadcrumbs from "@/components/tutorials/CourseBreadcrumbs";
import { coursePath, getCourse, getCourses, lessonPath, mediaPath } from "@/lib/tutorials";

type Props = { params: Promise<{ courseId: string; lessonSlug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return getCourses().flatMap((course) =>
    course.lessons.map((lesson) => ({ courseId: course.id, lessonSlug: lesson.slug })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { courseId, lessonSlug } = await params;
  const course = getCourse(courseId);
  const lesson = course?.lessons.find(({ slug }) => slug === lessonSlug);
  if (!course || !lesson) notFound();
  const title = lesson.seoTitle ?? `${lesson.title} — ${course.title} — Equal Horizons`;
  const description = lesson.seoDescription ?? lesson.summary ?? course.description;
  return pageMetadata({
    title, description, path: lessonPath(courseId, lessonSlug), type: "article",
    image: mediaPath(course.id, lesson.socialImage ?? course.cover),
    imageAlt: lesson.socialImageAlt ?? (lesson.socialImage ? `${lesson.title} project` : `${course.title} cover`),
  });
}

export default async function LessonPage({ params }: Props) {
  const { courseId, lessonSlug } = await params;
  const course = getCourse(courseId);
  const index = course?.lessons.findIndex(({ slug }) => slug === lessonSlug) ?? -1;
  if (!course || index < 0) notFound();
  const lesson = course.lessons[index];
  const previous = course.lessons[index - 1];
  const next = course.lessons[index + 1];
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "LearningResource",
        name: lesson.title,
        description: lesson.seoDescription ?? lesson.summary ?? course.description,
        inLanguage: "en",
        url: `${SITE_URL}${lessonPath(courseId, lessonSlug)}`,
        image: `${SITE_URL}${mediaPath(course.id, lesson.socialImage ?? course.cover)}`,
        learningResourceType: "Lesson",
        isAccessibleForFree: true,
        isPartOf: { "@type": "Course", name: course.title, url: `${SITE_URL}${coursePath(courseId)}` },
      }} />
      <main className="lesson-page">
        <div className="shell lesson-layout">
          <LessonSidebar course={course} currentSlug={lessonSlug} />
          <article className="lesson-article">
            <CourseBreadcrumbs items={[
              { label: "Home", path: "/" },
              { label: "Courses", path: "/tutorials" },
              { label: course.title, path: coursePath(courseId) },
              { label: lesson.title, path: lessonPath(courseId, lessonSlug) },
            ]} />
            <header>
              <p className="course-kicker">Lesson {index + 1} of {course.lessons.length}</p>
              <h1>{lesson.title}</h1>
              {lesson.summary && <p className="lesson-summary">{lesson.summary}</p>}
            </header>
            <LessonContent lesson={lesson} courseId={courseId} />
            <nav className="lesson-pagination" aria-label="Lesson navigation">
              {previous && <Link href={lessonPath(courseId, previous.slug)}><ArrowLeft aria-hidden="true" /> Previous: {previous.title}</Link>}
              {next && <Link className="lesson-pagination__next" href={lessonPath(courseId, next.slug)}>Next: {next.title} <ArrowRight aria-hidden="true" /></Link>}
            </nav>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
