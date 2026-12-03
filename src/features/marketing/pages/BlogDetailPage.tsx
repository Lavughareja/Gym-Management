import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Check, Loader2, Share2 } from "lucide-react";
import Seo from "../components/Seo";
import { breadcrumbLd } from "../content/structuredData";
import { Breadcrumbs, Container, CtaBanner } from "../components/ui";
import { fetchBlogBySlugApi } from "@/features/super-admin/superAdminApi";
import { SITE, absoluteUrl } from "../content/site";
import BlogCover from "../components/BlogCover";
import { blogExcerpt, formatBlogDate } from "../content/blog";
import type { BlogItem } from "../content/blog";

/** Readable article typography for admin-written HTML. */
const PROSE =
  "text-[17px] leading-[1.75] text-[#334155] [&_a]:text-[color:var(--primary)] [&_a]:underline [&_blockquote]:my-6 [&_blockquote]:border-l-4 [&_blockquote]:border-indigo-200 [&_blockquote]:pl-5 [&_blockquote]:italic [&_h2]:mb-3 [&_h2]:mt-10 [&_h2]:text-[26px] [&_h2]:font-bold [&_h2]:tracking-[-0.02em] [&_h2]:text-[#0b1020] [&_h3]:mb-2 [&_h3]:mt-8 [&_h3]:text-[20px] [&_h3]:font-semibold [&_h3]:text-[#0b1020] [&_img]:my-8 [&_img]:rounded-xl [&_li]:my-1.5 [&_ol]:my-5 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:my-5 [&_strong]:text-[#0b1020] [&_ul]:my-5 [&_ul]:list-disc [&_ul]:pl-6";

const BlogDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  // Result is tagged with its slug, so "loading" is derived: no setState in the effect body
  const [result, setResult] = useState<{ slug: string; blog: BlogItem | null } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!slug) return;
    let alive = true;
    fetchBlogBySlugApi(slug)
      .then((res) => alive && setResult({ slug, blog: res.data }))
      .catch(() => alive && setResult({ slug, blog: null }));
    return () => {
      alive = false;
    };
  }, [slug]);

  const loading = Boolean(slug) && result?.slug !== slug;
  const blog = loading ? null : (result?.blog ?? null);

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      await navigator.share({ title: blog?.title, url }).catch(() => undefined);
    } else {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-40">
        <Loader2 size={32} className="animate-spin text-[color:var(--primary)]" />
      </div>
    );
  }

  if (!blog) {
    return (
      <Container className="py-32 text-center">
        <Seo title="Article not found" description="This article could not be found." path={`/blogs/${slug ?? ""}`} noindex />
        <h1 className="text-[28px] font-bold text-[#0b1020]">Article not found</h1>
        <p className="mt-2 text-slate-500">It may have been moved or removed.</p>
        <Link to="/blogs" className="mt-6 inline-flex items-center gap-1.5 font-semibold text-[color:var(--primary)] no-underline">
          <ArrowLeft size={16} /> All articles
        </Link>
      </Container>
    );
  }

  const path = `/blogs/${blog.slug}`;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blogs" },
    { name: blog.title, path },
  ];
  const description = blogExcerpt(blog.content, 155);

  return (
    <>
      <Seo
        title={blog.title}
        description={description}
        path={path}
        image={blog.imageUrl}
        jsonLd={[
          breadcrumbLd(crumbs),
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: blog.title,
            description,
            image: blog.imageUrl ? [blog.imageUrl] : undefined,
            datePublished: blog.createdAt,
            author: { "@type": "Person", name: blog.author },
            publisher: { "@type": "Organization", name: SITE.name, logo: { "@type": "ImageObject", url: absoluteUrl(SITE.logo) } },
            mainEntityOfPage: absoluteUrl(path),
          },
        ]}
      />

      <article className="bg-white pb-20 pt-10 sm:pt-14">
        <Container className="max-w-[820px]">
          <Breadcrumbs items={crumbs} />
          <header>
            <h1 className="text-[34px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#0b1020] sm:text-[44px]">{blog.title}</h1>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-6">
              <p className="text-[14px] text-slate-500">
                By <span className="font-medium text-[#0b1020]">{blog.author}</span> ·{" "}
                <time dateTime={blog.createdAt}>{formatBlogDate(blog.createdAt, "long")}</time>
              </p>
              <button
                type="button"
                onClick={share}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-[10px] border border-slate-200 bg-white px-3 py-1.5 text-[13.5px] font-medium text-[#334155] hover:bg-slate-50"
              >
                {copied ? <Check size={15} className="text-emerald-600" /> : <Share2 size={15} />}
                {copied ? "Link copied" : "Share"}
              </button>
            </div>
          </header>

          {blog.imageUrl && <BlogCover blog={blog} className="mt-8 aspect-[16/9] rounded-2xl" />}

          {/* Content is written by GymInvite admins in Super Admin → Blog Management */}
          <div className={`mt-8 ${PROSE}`} dangerouslySetInnerHTML={{ __html: blog.content }} />

          <div className="mt-14 border-t border-slate-100 pt-6">
            <Link to="/blogs" className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-[color:var(--primary)] no-underline">
              <ArrowLeft size={16} /> All articles
            </Link>
          </div>
        </Container>
      </article>

      <CtaBanner />
    </>
  );
};

export default BlogDetailPage;
