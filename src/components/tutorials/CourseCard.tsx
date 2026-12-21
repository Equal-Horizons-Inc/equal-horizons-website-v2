import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/ssr";
import { coursePath, mediaPath, type Course } from "@/lib/tutorials";

export default function CourseCard({ course }: { course: Course }) {
  return (
    <article className="course-card">
      <div className="course-card__image">
        <Image src={mediaPath(course.id, course.cover)} alt={`${course.title} cover`} fill sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw" />
      </div>
      <div className="course-card__body">
        <h2>{course.title}</h2>
        <p className="course-card__summary">{course.description}</p>
        <p className="course-card__meta">
          {course.lessons.length} {course.lessons.length === 1 ? "lesson" : "lessons"} <span aria-hidden="true">•</span> ~{course.readingMinutes} min read
        </p>
        <Link className="arrow-link" href={coursePath(course.id)} aria-label={`Go to course: ${course.title}`}>
          Go to course <ArrowRight aria-hidden="true" weight="bold" />
        </Link>
      </div>
    </article>
  );
}
