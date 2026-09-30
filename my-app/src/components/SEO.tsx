import { useEffect } from "react";

interface SEOProps {
  title: string;
  description: string;
  canonicalPath?: string;
}

export default function SEO({
  title,
  description,
  canonicalPath,
}: SEOProps) {
  useEffect(() => {
    // ============================================================
    // TITLE
    // ============================================================
    document.title = title;

    // ============================================================
    // META DESCRIPTION
    // ============================================================
    let descriptionTag = document.querySelector(
      'meta[name="description"]'
    ) as HTMLMetaElement | null;

    if (!descriptionTag) {
      descriptionTag = document.createElement("meta");
      descriptionTag.setAttribute("name", "description");
      document.head.appendChild(descriptionTag);
    }

    descriptionTag.setAttribute("content", description);

    // ============================================================
    // CANONICAL
    // ============================================================
    let canonicalTag = document.querySelector(
      'link[rel="canonical"]'
    ) as HTMLLinkElement | null;

    if (!canonicalTag) {
      canonicalTag = document.createElement("link");
      canonicalTag.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalTag);
    }

    const path =
      canonicalPath ||
      window.location.pathname;

    const normalizedPath =
      path === "/"
        ? "/"
        : `/${path.replace(/^\/+|\/+$/g, "")}`;

    const canonicalUrl =
      `${window.location.origin}${normalizedPath}`;

    canonicalTag.setAttribute("href", canonicalUrl);
  }, [title, description, canonicalPath]);

  return null;
}