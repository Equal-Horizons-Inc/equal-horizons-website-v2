import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { cache } from "react";
import matter from "gray-matter";

const root = path.join(process.cwd(), "content", "tutorials");
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const imagePattern = /^[a-zA-Z0-9][a-zA-Z0-9._-]*\.(?:png|jpe?g|webp|gif)$/i;

export type Lesson = {
  slug: string;
  title: string;
  summary?: string;
  socialImage?: string;
  seoTitle?: string;
  seoDescription?: string;
  socialImageAlt?: string;
  source: string;
};

export type Course = {
  id: string;
  title: string;
  description: string;
  cover: string;
  order: number;
  featured: boolean;
  category: string;
  readingMinutes: number;
  lessons: Lesson[];
};

function fail(location: string, message: string): never {
  throw new Error(`Tutorial content error in ${location}: ${message}`);
}

function requiredText(value: unknown, location: string, field: string): string {
  if (typeof value !== "string" || !value.trim()) {
    fail(location, `"${field}" must be a non-empty string`);
  }
  return value.trim();
}

function loadCourse(id: string): Course {
  const dir = path.join(root, id);
  if (!slugPattern.test(id)) fail(id, "course folder must use a lowercase hyphenated ID");
  const configPath = path.join(dir, "course.json");
  if (!existsSync(configPath)) fail(id, "missing course.json");
  let config: Record<string, unknown>;
  try {
    config = JSON.parse(readFileSync(configPath, "utf8"));
  } catch (error) {
    fail(`${id}/course.json`, `invalid JSON: ${String(error)}`);
  }
  if (!config || typeof config !== "object" || Array.isArray(config)) {
    fail(`${id}/course.json`, "expected an object");
  }
  const location = `${id}/course.json`;
  const title = requiredText(config.title, location, "title");
  const description = requiredText(config.description, location, "description");
  const cover = requiredText(config.cover, location, "cover");
  if (!imagePattern.test(cover) || !existsSync(path.join(dir, cover)) || !statSync(path.join(dir, cover)).isFile()) {
    fail(location, "cover must name an existing PNG, JPEG, WebP or GIF in the course folder");
  }
  const category = config.category === undefined ? "General" : requiredText(config.category, location, "category");
  if (config.order !== undefined && (typeof config.order !== "number" || !Number.isFinite(config.order))) {
    fail(location, "order must be a finite number");
  }
  if (config.featured !== undefined && typeof config.featured !== "boolean") {
    fail(location, "featured must be a boolean");
  }

  const files = readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".mdx"))
    .map((entry) => entry.name);
  if (!files.length) fail(id, "at least one numbered .mdx lesson is required");
  const usedOrders = new Set<number>();
  const usedSlugs = new Set<string>();
  const lessons = files.map((file) => {
    const match = /^(\d+)-(.+)\.mdx$/.exec(file);
    const location = `${id}/${file}`;
    if (!match || !slugPattern.test(match[2])) {
      fail(location, "use a filename such as 01-intro.mdx");
    }
    const order = Number(match[1]);
    const slug = match[2];
    if (!Number.isSafeInteger(order) || usedOrders.has(order)) fail(location, "lesson number must be unique and a safe integer");
    if (usedSlugs.has(slug)) fail(location, "lesson slug must be unique");
    usedOrders.add(order);
    usedSlugs.add(slug);
    const raw = readFileSync(path.join(dir, file), "utf8");
    let parsed: ReturnType<typeof matter>;
    try {
      parsed = matter(raw);
    } catch (error) {
      fail(location, `invalid frontmatter: ${String(error)}`);
    }
    const title = requiredText(parsed.data.title, location, "title");
    const summary = parsed.data.summary === undefined ? undefined : requiredText(parsed.data.summary, location, "summary");
    const socialImage = parsed.data.socialImage === undefined ? undefined : requiredText(parsed.data.socialImage, location, "socialImage");
    const seoTitle = parsed.data.seoTitle === undefined ? undefined : requiredText(parsed.data.seoTitle, location, "seoTitle");
    const seoDescription = parsed.data.seoDescription === undefined ? undefined : requiredText(parsed.data.seoDescription, location, "seoDescription");
    const socialImageAlt = parsed.data.socialImageAlt === undefined ? undefined : requiredText(parsed.data.socialImageAlt, location, "socialImageAlt");
    if (socialImage) {
      const parts = socialImage.split("/");
      const imagePath = path.join(dir, socialImage);
      if (parts.some((part) => !/^[a-zA-Z0-9][a-zA-Z0-9._-]*$/.test(part)) ||
          !imagePattern.test(parts[parts.length - 1]) || !existsSync(imagePath) || !statSync(imagePath).isFile()) {
        fail(location, "socialImage must name an existing image in the course folder");
      }
    }
    if (!parsed.content.trim()) fail(location, "lesson body must not be empty");
    return { order, slug, title, summary, socialImage, seoTitle, seoDescription, socialImageAlt, source: parsed.content };
  }).sort((a, b) => a.order - b.order);

  const wordCount = lessons.reduce((total, lesson) => {
    const prose = lesson.source.replace(/```[\s\S]*?```/g, " ").replace(/<[^>]*>/g, " ").replace(/\]\([^)]*\)/g, "]");
    return total + (prose.match(/[\p{L}\p{N}]+/gu)?.length ?? 0);
  }, 0);

  return {
    id, title, description, cover, category, readingMinutes: Math.max(1, Math.ceil(wordCount / 200)),
    order: (config.order as number | undefined) ?? Number.MAX_SAFE_INTEGER,
    featured: (config.featured as boolean | undefined) ?? false,
    lessons,
  };
}

export const getCourses = cache((): Course[] => {
  if (!existsSync(root)) return [];
  return readdirSync(root, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith("."))
    .map((entry) => loadCourse(entry.name))
    .sort((a, b) => Number(b.featured) - Number(a.featured) || a.order - b.order || a.id.localeCompare(b.id));
});

export function getCourse(id: string) {
  return getCourses().find((course) => course.id === id);
}

export function coursePath(id: string) {
  return `/tutorials/course/${id}`;
}

export function lessonPath(id: string, slug: string) {
  return `${coursePath(id)}/${slug}`;
}

export function mediaPath(id: string, filename: string) {
  const name = filename.replace(/^\.\//, "");
  return `/tutorials/media/${id}/${name.split("/").map(encodeURIComponent).join("/")}`;
}

export function getCourseImages(id: string): string[] {
  if (!getCourse(id)) return [];
  const dir = path.join(root, id);
  const images: string[] = [];

  function collect(relativeDir: string) {
    const absoluteDir = path.join(dir, relativeDir);
    if (!existsSync(absoluteDir)) return;
    for (const entry of readdirSync(absoluteDir, { withFileTypes: true })) {
      const relative = relativeDir ? `${relativeDir}/${entry.name}` : entry.name;
      if (entry.isFile() && imagePattern.test(entry.name)) images.push(relative);
      if (entry.isDirectory() && relativeDir) collect(relative);
    }
  }

  collect("");
  collect("images");
  return images;
}

export function readCourseImage(id: string, filename: string) {
  if (!getCourseImages(id).includes(filename)) return undefined;
  return readFileSync(path.join(root, id, filename));
}
