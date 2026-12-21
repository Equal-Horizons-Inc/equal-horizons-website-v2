import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/ssr";
import { notFound } from "next/navigation";
import Footer from "@/app/Footer";
import { SITE_URL } from "@/app/site-config";
import { pageMetadata } from "@/lib/page-metadata";
import JsonLd from "@/components/JsonLd";
import CourseBreadcrumbs from "@/components/tutorials/CourseBreadcrumbs";
import { coursePath, getCourse, getCourses, lessonPath, mediaPath } from "@/lib/tutorials";

type Props = { params: Promise<{ courseId: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return getCourses().map(({ id }) => ({ courseId: id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const course = getCourse((await params).courseId);
  if (!course) notFound();
  const title = `${course.title} — Equal Horizons`;
  return pageMetadata({
    title, description: course.description, path: coursePath(course.id),
    image: mediaPath(course.id, course.cover), imageAlt: `${course.title} cover`,
  });
}

export default async function CoursePage({ params }: Props) {
  const course = getCourse((await params).courseId);
  if (!course) notFound();
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Course",
        name: course.title,
        description: course.description,
        url: `${SITE_URL}${coursePath(course.id)}`,
        image: `${SITE_URL}${mediaPath(course.id, course.cover)}`,
        isAccessibleForFree: true,
        provider: { "@type": "Organization", name: "Equal Horizons", url: SITE_URL },
      }} />
      <main>
        <header className="courses-hero">
          <div className="shell">
            <CourseBreadcrumbs items={[
              { label: "Home", path: "/" },
              { label: "Courses", path: "/tutorials" },
              { label: course.title, path: coursePath(course.id) },
            ]} />
            <p className="course-kicker">{course.lessons.length} lessons · Free course</p>
            <h1>{course.title}</h1>
            <p>{course.description}</p>
            <Link className="btn course-start" href={lessonPath(course.id, course.lessons[0].slug)}>
              Start course <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </header>
        <section className="shell courses-index">
          <h2 className="course-list-title">Course lessons</h2>
          <ol className="course-overview-list">
            {course.lessons.map((lesson) => (
              <li key={lesson.slug}>
                <Link href={lessonPath(course.id, lesson.slug)}>{lesson.title}</Link>
                {lesson.summary && <p>{lesson.summary}</p>}
              </li>
            ))}
          </ol>
        </section>
      </main>
      <Footer />
    </>
  );
}
