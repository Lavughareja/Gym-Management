import { BookOpen } from "lucide-react";
import type { BlogItem } from "../content/blog";

const BlogCover = ({ blog, className = "" }: { blog: BlogItem; className?: string }) =>
  blog.imageUrl ? (
    <img src={blog.imageUrl} alt={blog.title} loading="lazy" decoding="async" className={`w-full overflow-hidden object-cover ${className}`} />
  ) : (
    <div className={`flex w-full items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-50 to-slate-100 ${className}`}>
      <BookOpen size={36} className="text-indigo-300" />
    </div>
  );

export default BlogCover;
