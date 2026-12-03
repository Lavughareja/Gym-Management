import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Loader2 } from "lucide-react";
import BlogCover from "../components/BlogCover";
import { blogExcerpt, formatBlogDate } from "../content/blog";
import type { BlogItem } from "../content/blog";
import Seo from "../components/Seo";
import { breadcrumbLd } from "../content/structuredData";
import { Breadcrumbs, Container, CtaBanner, SectionHeading } from "../components/ui";
import { fetchPublicBlogsApi } from "@/features/super-admin/superAdminApi";

const BlogListPage = () => {
  const [blogs, setBlogs] = useState<BlogItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPublicBlogsApi()
      .then((res) => setBlogs(Array.isArray(res.data) ? res.data : []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blogs" },
  ];
  const [featured, ...rest] = blogs;

  return (
    <>
      <Seo
        title="Gym Business Blog – Tips to Grow Your Gym"
        description="Guides and ideas for gym owners: member retention, renewals, sales, attendance, billing and running a profitable gym or fitness studio."
        path="/blogs"
        keywords={["gym business tips", "how to grow a gym", "gym owner blog", "gym marketing ideas"]}
        jsonLd={[breadcrumbLd(crumbs)]}
      />

      <section className="bg-white pb-24 pt-10 sm:pt-14">
        <Container>
          <Breadcrumbs items={crumbs} />
          <SectionHeading
            as="h1"
            align="left"
            eyebrow="Blog"
            title="Ideas for running a better gym"
            lead="Practical guides on members, renewals, sales and operations for gym and fitness studio owners."
          />

          {loading ? (
            <div className="flex justify-center py-24">
              <Loader2 size={32} className="animate-spin text-[color:var(--primary)]" />
            </div>
          ) : blogs.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 py-20 text-center">
              <BookOpen size={36} className="mx-auto text-slate-300" />
              <h2 className="mt-4 text-[20px] font-semibold text-[#0b1020]">No articles yet</h2>
              <p className="mt-1 text-[15px] text-slate-500">New guides are on the way. Check back soon.</p>
            </div>
          ) : (
            <>
              {/* Featured (latest) post */}
              <Link
                to={`/blogs/${featured.slug}`}
                className="group mb-14 grid overflow-hidden rounded-[20px] border border-slate-200 no-underline md:grid-cols-2"
              >
                <BlogCover blog={featured} className="aspect-[16/10] md:aspect-auto md:h-full" />
                <div className="flex flex-col justify-center p-8 sm:p-10">
                  <p className="text-[13px] font-medium text-slate-500">
                    {formatBlogDate(featured.createdAt)} · {featured.author}
                  </p>
                  <h2 className="mt-3 text-[26px] font-bold leading-tight tracking-[-0.02em] text-[#0b1020] group-hover:text-[color:var(--primary)]">
                    {featured.title}
                  </h2>
                  <p className="mt-3 text-[15.5px] leading-relaxed text-[#475569]">{blogExcerpt(featured.content, 220)}</p>
                  <span className="mt-6 inline-flex items-center gap-1 text-[14.5px] font-semibold text-[color:var(--primary)]">
                    Read article <ArrowRight size={15} />
                  </span>
                </div>
              </Link>

              {rest.length > 0 && (
                <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                  {rest.map((b) => (
                    <Link key={b._id} to={`/blogs/${b.slug}`} className="group flex flex-col no-underline">
                      <BlogCover blog={b} className="aspect-[16/10] rounded-2xl border border-slate-200" />
                      <p className="mt-5 text-[13px] font-medium text-slate-500">{formatBlogDate(b.createdAt)}</p>
                      <h3 className="mt-2 text-[18px] font-semibold leading-snug text-[#0b1020] group-hover:text-[color:var(--primary)]">{b.title}</h3>
                      <p className="mt-2 text-[14.5px] leading-relaxed text-[#475569]">{blogExcerpt(b.content)}</p>
                    </Link>
                  ))}
                </div>
              )}
            </>
          )}
        </Container>
      </section>

      <CtaBanner />
    </>
  );
};

export default BlogListPage;
