export interface BlogItem {
  _id: string;
  title: string;
  slug: string;
  content: string;
  imageUrl?: string;
  author: string;
  createdAt: string;
}

export const formatBlogDate = (d: string, month: "short" | "long" = "short") =>
  new Date(d).toLocaleDateString("en-GB", { day: "numeric", month, year: "numeric" });

export const blogExcerpt = (html: string, len = 150) => {
  const text = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  return text.length > len ? `${text.slice(0, len).trimEnd()}…` : text;
};
