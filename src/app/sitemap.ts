import type { MetadataRoute } from "next";
import { projects } from "./projects/data";
import { SITE_URL } from "./site-config";
import { coursePath, getCourses, lessonPath } from "@/lib/tutorials";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/about`,
      changeFrequency: "yearly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/projects`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/tutorials`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/get-involved`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/privacy`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${SITE_URL}/projects/${project.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const courseRoutes: MetadataRoute.Sitemap = getCourses().flatMap((course) => [
    { url: `${SITE_URL}${coursePath(course.id)}` },
    ...course.lessons.map((lesson) => ({ url: `${SITE_URL}${lessonPath(course.id, lesson.slug)}` })),
  ]);

  return [...staticRoutes, ...projectRoutes, ...courseRoutes];
}
