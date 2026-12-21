import type { Metadata } from "next";
import Footer from "../Footer";
import CourseCard from "@/components/tutorials/CourseCard";
import CourseCatalog from "@/components/tutorials/CourseCatalog";
import JsonLd from "@/components/JsonLd";
import { coursePath, getCourses } from "@/lib/tutorials";
import { SITE_URL } from "@/app/site-config";
import { pageMetadata } from "@/lib/page-metadata";

const description = "Free, practical courses from Equal Horizons. Read at your own pace and work through each lesson in order.";

export const metadata: Metadata = pageMetadata({
  title: "Courses — Equal Horizons",
  description,
  path: "/tutorials",
});

export default function CoursesPage() {
  const courses = getCourses();
  return (
    <>
      {courses.length > 0 && <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        itemListElement: courses.map((course, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `${SITE_URL}${coursePath(course.id)}`,
          item: {
            "@type": "Course",
            name: course.title,
            description: course.description,
            provider: { "@type": "Organization", name: "Equal Horizons", url: SITE_URL },
          },
        })),
      }} />}
      <main>
        <header className="courses-hero">
          <div className="shell">
            <h1>Courses</h1>
            <p>{description}</p>
          </div>
        </header>
        <section className="shell courses-index" aria-label="Available courses">
          {courses.length ? (
            <CourseCatalog categories={courses.map((course) => course.category)}>
              {courses.map((course) => <CourseCard key={course.id} course={course} />)}
            </CourseCatalog>
          ) : <p>No courses are available yet. Check back for new lessons.</p>}
        </section>
      </main>
      <Footer />
    </>
  );
}
