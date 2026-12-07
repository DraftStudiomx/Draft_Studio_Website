import { groq } from "next-sanity";

// All projects (for /work page and home preview)
export const projectsQuery = groq`
  *[_type == "project"] | order(order asc) {
    _id,
    title,
    "slug": slug.current,
    tags,
    year,
    sizeWork,
    sizeHome,
    coverImage,
    featured,
    "description": description
  }
`;

// Single project by slug (for /work/[slug] page)
export const projectBySlugQuery = groq`
  *[_type == "project" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    tags,
    year,
    liveUrl,
    liveName,
    coverImage,
    heroImage,
    solutionImage,
    "heroTag": heroTag,
    "description": description,
    "challenge": challenge,
    "approach": approach,
    "solutionCaption": solutionCaption,
    "solutionText": solutionText,
    "deliverables": deliverables,
    order,
    "nextProject": nextProject-> {
      title,
      "slug": slug.current
    }
  }
`;

// All slugs (for generateStaticParams)
export const projectSlugsQuery = groq`
  *[_type == "project"] { "slug": slug.current }
`;

// ─── Blog ────────────────────────────────────────────────────────────────────

export const postsQuery = `
  *[_type == "post" && defined(slug.current) && publishedAt <= now()] | order(publishedAt desc) {
    "slug": slug.current,
    title,
    excerpt,
    category,
    publishedAt,
    "charsEs": length(pt::text(body.es)),
    "charsEn": length(pt::text(body.en))
  }
`;

export const postBySlugQuery = `
  *[_type == "post" && slug.current == $slug && publishedAt <= now()][0] {
    "slug": slug.current,
    title,
    excerpt,
    seoTitle,
    category,
    publishedAt,
    updatedAt,
    coverImage,
    body,
    "related": *[_type == "post" && slug.current != $slug && publishedAt <= now()] | order(publishedAt desc)[0...2] {
      "slug": slug.current, title, category, publishedAt
    }
  }
`;

export const postSlugsQuery = `
  *[_type == "post" && defined(slug.current) && publishedAt <= now()] { "slug": slug.current, publishedAt, updatedAt }
`;
