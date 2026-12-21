import type { Metadata } from "next";
import Navbar from "../Navbar";
import Footer from "../Footer";
import CourseCard from "@/components/tutorials/CourseCard";
import CourseCatalog from "@/components/tutorials/CourseCatalog";
import { getCourses } from "@/lib/tutorials";
import { SITE_URL } from "../site-config";

const description = "Free, practical courses from Equal Horizons. Read at your own pace and work through each lesson in order.";

export const metadata: Metadata = {
  title: "Courses — Equal Horizons",
  description,
  alternates: { canonical: "/tutorials" },
  openGraph: { title: "Courses — Equal Horizons", description, url: `${SITE_URL}/tutorials` },
};

export default function CoursesPage() {
  const courses = getCourses();
  return (
    <>
      <Navbar />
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
