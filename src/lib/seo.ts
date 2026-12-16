import { type Metadata } from "next";

const SHARE_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Мебели Андрей Какрински",
};

interface PageMetadata {
  title: string;
  description: string;
  /** Address of the page itself, such as "/products". */
  path: string;
  /** Texts for shared links, when they differ from the page's own. */
  shareTitle?: string;
  shareDescription?: string;
  shareImage?: string;
}

/**
 * Next.js replaces `openGraph` and `twitter` as a whole when a page sets them,
 * so every page gets the complete set here, with its own canonical address.
 */
export function pageMetadata({
  title,
  description,
  path,
  shareTitle = title,
  shareDescription = description,
  shareImage,
}: PageMetadata): Metadata {
  const images = [shareImage ? { url: shareImage } : SHARE_IMAGE];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: shareTitle,
      description: shareDescription,
      url: path,
      siteName: "Мебели Андрей Какрински",
      locale: "bg_BG",
      type: "website",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description: shareDescription,
      images,
    },
  };
}
