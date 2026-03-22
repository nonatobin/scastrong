import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://scastrong.com";
  const lastModified = new Date();

  return [
    { url: baseUrl, lastModified, priority: 1.0 },
    { url: `${baseUrl}/vote`, lastModified, priority: 0.9 },
    { url: `${baseUrl}/million-dollar-offer`, lastModified, priority: 0.9 },
    { url: `${baseUrl}/evidence`, lastModified, priority: 0.8 },
    {
      url: `${baseUrl}/evidence/board-never-approved-sale`,
      lastModified,
      priority: 0.8,
    },
    { url: `${baseUrl}/evidence/board`, lastModified, priority: 0.7 },
    { url: `${baseUrl}/evidence/management`, lastModified, priority: 0.7 },
    { url: `${baseUrl}/evidence/attorney`, lastModified, priority: 0.7 },
    { url: `${baseUrl}/evidence/timeline`, lastModified, priority: 0.7 },
    { url: `${baseUrl}/transparency`, lastModified, priority: 0.7 },
    { url: `${baseUrl}/fitness`, lastModified, priority: 0.7 },
    { url: `${baseUrl}/mediation`, lastModified, priority: 0.7 },
    { url: `${baseUrl}/sca-yahoo`, lastModified, priority: 0.6 },
    { url: `${baseUrl}/about`, lastModified, priority: 0.6 },
    { url: `${baseUrl}/contact`, lastModified, priority: 0.5 },
  ];
}
