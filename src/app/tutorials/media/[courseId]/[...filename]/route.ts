import { getCourses, getCourseImages, readCourseImage } from "@/lib/tutorials";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return getCourses().flatMap((course) =>
    getCourseImages(course.id).map((filename) => ({ courseId: course.id, filename: filename.split("/") })),
  );
}

export async function GET(_request: Request, { params }: { params: Promise<{ courseId: string; filename: string[] }> }) {
  const { courseId, filename } = await params;
  const name = filename.join("/");
  const image = readCourseImage(courseId, name);
  if (!image) return new Response(null, { status: 404 });
  const extension = name.split(".").pop()?.toLowerCase();
  const type = extension === "jpg" || extension === "jpeg" ? "jpeg" : extension;
  return new Response(new Uint8Array(image), { headers: { "Content-Type": `image/${type}` } });
}
