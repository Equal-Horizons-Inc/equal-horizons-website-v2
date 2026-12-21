import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react/ssr";
import { notFound } from "next/navigation";
import Navbar from "@/app/Navbar";
import Footer from "@/app/Footer";
import { SITE_URL } from "@/app/site-config";
import { coursePath, getCourse, getCourses, lessonPath } from "@/lib/tutorials";

type Props = { params: Promise<{ courseId: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return getCourses().map(({ id }) => ({ courseId: id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const course = getCourse((await params).courseId);
  if (!course) notFound();
  const title = `${course.title} — Equal Horizons`;
  const url = `${SITE_URL}${coursePath(course.id)}`;
  return {
    title, description: course.description,
    alternates: { canonical: url },
    openGraph: { title, description: course.description, url },
  };
}

export default async function CoursePage({ params }: Props) {
  const course = getCourse((await params).courseId);
  if (!course) notFound();
  return (
    <>
      <Navbar />
      <main>
        <header className="courses-hero">
          <div className="shell">
            <Link className="course-back" href="/tutorials"><ArrowLeft aria-hidden="true" /> All courses</Link>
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
