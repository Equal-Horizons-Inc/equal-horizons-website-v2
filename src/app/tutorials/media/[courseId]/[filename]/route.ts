import { getCourses, getCourseImages, readCourseImage } from "@/lib/tutorials";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return getCourses().flatMap((course) =>
    getCourseImages(course.id).map((filename) => ({ courseId: course.id, filename })),
  );
}

export async function GET(_request: Request, { params }: { params: Promise<{ courseId: string; filename: string }> }) {
  const { courseId, filename } = await params;
  const image = readCourseImage(courseId, filename);
  if (!image) return new Response(null, { status: 404 });
  const extension = filename.split(".").pop()?.toLowerCase();
  const type = extension === "jpg" || extension === "jpeg" ? "jpeg" : extension;
  return new Response(new Uint8Array(image), { headers: { "Content-Type": `image/${type}` } });
}
