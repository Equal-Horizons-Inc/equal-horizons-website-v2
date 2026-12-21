import Link from "next/link";
import { lessonPath, type Course } from "@/lib/tutorials";

export default function LessonSidebar({ course, currentSlug }: { course: Course; currentSlug: string }) {
  const list = (
    <ol className="lesson-sidebar__list">
      {course.lessons.map((lesson, index) => (
        <li key={lesson.slug}>
          <Link href={lessonPath(course.id, lesson.slug)} aria-current={lesson.slug === currentSlug ? "page" : undefined}>
            <span className="lesson-sidebar__number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            {lesson.title}
          </Link>
        </li>
      ))}
    </ol>
  );
  return (
    <aside className="lesson-sidebar">
      <nav className="lesson-sidebar__desktop" aria-label="Course lessons">
        <p className="course-kicker">Lessons</p>
        {list}
      </nav>
      <details className="lesson-sidebar__mobile">
        <summary>Course lessons</summary>
        <nav aria-label="Course lessons">{list}</nav>
      </details>
    </aside>
  );
}
