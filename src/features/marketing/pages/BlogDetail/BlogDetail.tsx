import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Loader, Clock, Share2 } from "lucide-react";
import { fetchBlogBySlugApi } from "@/features/super-admin/superAdminApi";
import { Navbar } from "@/features/marketing/pages/Home/Home";
interface BlogItem {
  _id: string;
  title: string;
  slug: string;
  content: string;
  imageUrl?: string;
  author: string;
  createdAt: string;
}
export const BlogDetail: React.FC = () => {
  const navigate = useNavigate();
  const { slug } = useParams<{ slug: string }>();
  const onBack = () => navigate("/blogs");
  const [blog, setBlog] = useState<BlogItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    if (!slug) {
      setError("Blog not found");
      setLoading(false);
      return;
    }
    fetchBlogBySlugApi(slug).then(res => setBlog(res.data)).catch(err => {
      console.error(err);
      setError("Blog not found or has been removed.");
    }).finally(() => setLoading(false));
  }, [slug]);
  const formatDate = (d: string) => {
    return new Date(d).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: blog?.title,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }
  };
  return <div className="min-h-screen [background:#ffffff] [font-family:Inter,sans-serif]">
      <Navbar onLogin={() => {}} />

      <main className="pt-25 pb-20">
        {loading ? <div className="flex justify-center p-30">
            <Loader size={40} className="[animation:spin_1s_linear_infinite] text-[color:var(--primary)]" />
          </div> : error || !blog ? <div className="text-center p-30">
            <h2 className="text-[2rem] font-bold text-[#0f172a] mb-4">{error}</h2>
            <button className="gc-btn-primary" onClick={onBack}>Back to Blogs</button>
          </div> : <article className="max-w-[800px] my-0 mx-auto py-0 px-6">
            <button onClick={onBack} className="inline-flex items-center gap-2 [background:none] [border:none] text-[#64748b] font-semibold cursor-pointer mb-8">
              <ArrowLeft size={18} /> Back to Blogs
            </button>

            <h1 className="text-[3rem] font-extrabold text-[#0f172a] leading-[1.2] mb-6 tracking-[-0.02em]">
              {blog.title}
            </h1>

            <div className="flex items-center justify-between flex-wrap gap-4 mb-10 pb-6 [border-bottom:1px_solid_#e2e8f0]">
              <div className="flex items-center gap-6 text-[#64748b] text-[0.95rem]">
                <span className="flex items-center gap-1.5">
                  <div className="w-[32px] h-[32px] rounded-[50%] [background:var(--primary)] text-white flex items-center justify-center font-bold text-[14px]">
                    {blog.author.charAt(0).toUpperCase()}
                  </div>
                  <span className="font-semibold text-[#334155]">{blog.author}</span>
                </span>
                <span className="flex items-center gap-1.5"><Clock size={16} /> {formatDate(blog.createdAt)}</span>
              </div>
              
              <button onClick={handleShare} onMouseEnter={e => e.currentTarget.style.background = "#e2e8f0"} onMouseLeave={e => e.currentTarget.style.background = "#f1f5f9"} className="flex items-center gap-2 [background:#f1f5f9] [border:none] py-2 px-4 rounded-[20px] text-[#475569] font-semibold cursor-pointer [transition:background_0.2s]">
                <Share2 size={16} /> Share
              </button>
            </div>

            {blog.imageUrl && <div className="mb-12 rounded-2xl overflow-hidden [box-shadow:0_10px_30px_rgba(0,0,0,0.1)]">
                <img src={blog.imageUrl} alt={blog.title} className="w-full h-auto block" />
              </div>}

            <div dangerouslySetInnerHTML={{
          __html: blog.content.replace(/\n/g, "<br/>")
        }} className="text-[1.1rem] leading-[1.8] text-[#334155]" />
          </article>}
      </main>
    </div>;
};