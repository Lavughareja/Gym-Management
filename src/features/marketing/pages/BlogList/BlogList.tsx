import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Loader, BookOpen, Clock, User } from "lucide-react";
import { fetchPublicBlogsApi } from "@/features/super-admin/superAdminApi";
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
export const BlogList: React.FC = () => {
  const navigate = useNavigate();
  const onBack = () => navigate(-1);
  const [blogs, setBlogs] = useState<BlogItem[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetchPublicBlogsApi().then(res => setBlogs(res.data)).catch(console.error).finally(() => setLoading(false));
  }, []);
  const formatDate = (d: string) => {
    return new Date(d).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };
  const getExcerpt = (html: string) => {
    const text = html.replace(/<[^>]+>/g, '');
    return text.length > 120 ? text.substring(0, 120) + "..." : text;
  };
  return <div className="min-h-screen [background:#f8fafc] [font-family:Inter,sans-serif]">
      <Navbar onLogin={() => {}} />

      <main className="pt-25 pb-15 max-w-[1200px] my-0 mx-auto pl-6 pr-6">
        <button onClick={onBack} className="inline-flex items-center gap-2 [background:none] [border:none] text-[#64748b] font-semibold cursor-pointer mb-8">
          <ArrowLeft size={18} /> Back to Home
        </button>

        <div className="mb-12">
          <h1 className="text-[2.5rem] font-extrabold text-[#0f172a] mb-4">
            GymInvite <span className="text-[color:var(--primary)]">Blog</span>
          </h1>
          <p className="text-[1.1rem] text-[#64748b] max-w-[600px]">
            Discover tips, strategies, and industry insights to help you grow your gym and manage your business effectively.
          </p>
        </div>

        {loading ? <div className="flex justify-center p-20">
            <Loader size={36} className="[animation:spin_1s_linear_infinite] text-[color:var(--primary)]" />
          </div> : blogs.length === 0 ? <div className="text-center p-20 [background:white] rounded-2xl [border:1px_dashed_#cbd5e1]">
            <BookOpen size={48} className="mt-0 mr-auto mb-4 ml-auto text-[#94a3b8]" />
            <h3 className="text-[1.5rem] font-bold text-[#334155]">No posts yet</h3>
            <p className="text-[#64748b]">Check back soon for new articles and updates.</p>
          </div> : <div className="grid [grid-template-columns:repeat(auto-fill,minmax(320px,1fr))] gap-8">
            {blogs.map(blog => <div key={blog._id} onClick={() => {
          navigate(`/blogs/${blog.slug}`);
        }} onMouseEnter={e => {
          e.currentTarget.style.transform = "translateY(-4px)";
          e.currentTarget.style.boxShadow = "0 12px 30px rgba(0,0,0,0.1)";
        }} onMouseLeave={e => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.05)";
        }} className="[background:white] rounded-2xl overflow-hidden [box-shadow:0_4px_20px_rgba(0,0,0,0.05)] flex flex-col [transition:transform_0.2s,box-shadow_0.2s] cursor-pointer">
                {blog.imageUrl ? <div style={{
            backgroundImage: `url(${blog.imageUrl})`
          }} className="h-[200px] w-full [background-size:cover] [background-position:center]" /> : <div className="h-[200px] w-full [background:linear-gradient(135deg,#e0e7ff,#ede9fe)] flex items-center justify-center">
                    <BookOpen size={48} color="#818cf8" opacity={0.5} />
                  </div>}
                
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-4 text-[#64748b] text-[0.85rem] mb-3">
                    <span className="flex items-center gap-1"><Clock size={14} /> {formatDate(blog.createdAt)}</span>
                    <span className="flex items-center gap-1"><User size={14} /> {blog.author}</span>
                  </div>
                  
                  <h3 className="text-[1.25rem] font-bold text-[#0f172a] mb-3 leading-[1.4]">
                    {blog.title}
                  </h3>
                  
                  <p className="text-[#475569] text-[0.95rem] leading-[1.6] mb-6 flex-1">
                    {getExcerpt(blog.content)}
                  </p>
                  
                  <div className="flex items-center text-[color:var(--primary)] font-semibold text-[0.95rem] gap-1">
                    Read Article <ArrowRight size={16} />
                  </div>
                </div>
              </div>)}
          </div>}
      </main>
    </div>;
};