import { createClient } from '@sanity/client';

const projectId = import.meta.env.VITE_SANITY_PROJECT_ID || '';
const dataset = import.meta.env.VITE_SANITY_DATASET || 'production';
const apiVersion = '2026-01-01';

export const isSanityConfigured = Boolean(projectId);

export const sanityClient = isSanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: true,
    })
  : null;

export interface ResearchNote {
  _id: string;
  title: string;
  slug: string;
  domain: string;
  publishedAt: string;
  summary: string;
  role?: string;
  supervision?: string;
  pdfUrl?: string;
  coverImageUrl?: string;
  tags?: string[];
  body?: any[];
}

export const RESEARCH_LIST_QUERY = `*[_type == "researchNote"] | order(publishedAt desc) {
  _id,
  title,
  "slug": slug.current,
  domain,
  publishedAt,
  summary,
  role,
  supervision,
  "pdfUrl": pdfFile.asset->url,
  "coverImageUrl": coverImage.asset->url,
  tags
}`;

export const RESEARCH_BY_SLUG_QUERY = `*[_type == "researchNote" && slug.current == $slug][0] {
  _id,
  title,
  "slug": slug.current,
  domain,
  publishedAt,
  summary,
  role,
  supervision,
  "pdfUrl": pdfFile.asset->url,
  "coverImageUrl": coverImage.asset->url,
  tags,
  body[]{
    ...,
    _type == "image" => {
      ...,
      "asset": asset->{
        _id,
        url
      }
    }
  }
}`;
