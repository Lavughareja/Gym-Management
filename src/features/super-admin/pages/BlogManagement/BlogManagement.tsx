import './BlogManagement.css';
import React, { useState, useEffect } from "react";
import { Plus, Pencil, Trash2, Check, X, Loader, Globe, Image, BookOpen, Eye, EyeOff, Clock, User } from "lucide-react";
import {
  saFetchBlogsApi,
  saCreateBlogApi,
  saUpdateBlogApi,
  saDeleteBlogApi,
  saUploadImageApi,
} from "@/features/super-admin/superAdminApi";

interface BlogItem {
  _id: string;
  title: string;
  slug: string;
  content: string;
  imageUrl?: string;
  author: string;
  isPublished: boolean;
  createdAt: string;
}

const BLANK_BLOG = { title: "", content: "", imageUrl: "", author: "Super Admin", isPublished: true };

const BlogManagement: React.FC = () => {
  const [blogs, setBlogs] = useState<BlogItem[]>([]);
  const [loading, setLoading] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(BLANK_BLOG);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);

  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);

  const showToast = (msg: string, type: "success" | "error" = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const loadBlogs = async () => {
    setLoading(true);
    try {
      const res = await saFetchBlogsApi();
      setBlogs(res.data || []);
    } catch {
      showToast("Failed to load Blogs", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBlogs();
  }, []);

  const openAdd = () => {
    setForm(BLANK_BLOG);
    setEditingId(null);
    setShowModal(true);
  };

  const openEdit = (b: BlogItem) => {
    setForm({ 
      title: b.title, 
      content: b.content, 
      imageUrl: b.imageUrl || "", 
      author: b.author, 
      isPublished: b.isPublished 
    });
    setEditingId(b._id);
    setShowModal(true);
  };

  const saveBlog = async () => {
    if (!form.title.trim() || !form.content.trim()) {
      showToast("Title and content are required", "error");
      return;
    }
    setSaving(true);
    try {
      if (editingId) {
        await saUpdateBlogApi(editingId, form);
        showToast("Blog updated!");
      } else {
        await saCreateBlogApi(form);
        showToast("Blog created!");
      }
      setShowModal(false);
      loadBlogs();
    } catch {
      showToast("Save failed", "error");
    } finally {
      setSaving(false);
    }
  };

  const deleteBlog = async (b: BlogItem) => {
    if (!window.confirm(`Delete Blog "${b.title}"?`)) return;
    setDeletingId(b._id);
    try {
      await saDeleteBlogApi(b._id);
      showToast("Blog deleted");
      loadBlogs();
    } catch {
      showToast("Delete failed", "error");
    } finally {
      setDeletingId(null);
    }
  };

  const formatDate = (d: string) => {
    return new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  return (
    <div className="page">
      {toast && (
        <div className="toast" style={{background: toast.type === "success" ? "#16a34a" : "#dc2626" }}>
          {toast.type === "success" ? <Check size={16} /> : <X size={16} />} {toast.msg}
        </div>
      )}

      <div className="header">
        <div>
          <div className="page-title"><BookOpen size={20} className="text-primary" /> Blog Management</div>
          <div className="page-sub">Manage public blog posts for SEO and announcements</div>
        </div>
        <button className="add-btn" onClick={openAdd}>
          <Plus size={18} /> Add Blog
        </button>
      </div>

      {loading ? (
        <div className="center"><Loader size={32} className="text-primary" style={{ animation: "spin 1s linear infinite" }} /></div>
      ) : blogs.length === 0 ? (
        <div className="empty">
          <Globe size={48} className="text-[color:var(--text-muted)]" />
          <h3 className="mt-3 mr-0 mb-1 ml-0 text-[color:var(--text-secondary)]">No Blogs Yet</h3>
          <p className="text-[color:var(--text-muted)] text-[14px]">Create your first blog post to get started.</p>
          <button className="add-btn" onClick={openAdd}><Plus size={16} /> Create Blog</button>
        </div>
      ) : (
        <div className="grid">
          {blogs.map((b) => (
            <div key={b._id} className="card">
              {b.imageUrl ? (
                <div className="h-[160px] w-full [background-size:cover] [background-position:center] [border-top-left-radius:16px] [border-top-right-radius:16px]" style={{ backgroundImage: `url(${b.imageUrl})` }} />
              ) : (
                <div className="h-[160px] w-full [background:linear-gradient(135deg,#e0e7ff,#ede9fe)] flex items-center justify-center [border-top-left-radius:16px] [border-top-right-radius:16px]">
                  <Image size={40} color="#818cf8" opacity={0.5} />
                </div>
              )}
              
              <div className="p-5 flex flex-col gap-3 flex-1">
                <div className="flex justify-between items-start gap-3">
                  <div className="card-title">{b.title}</div>
                  <span className="status-badge shrink-0" style={{ background: b.isPublished ? "color-mix(in srgb, #22c55e 14%, transparent)" : "var(--bg-subtle)", color: b.isPublished ? "#16a34a" : "var(--text-secondary)" }}>
                    {b.isPublished ? <><Eye size={10} /> Published</> : <><EyeOff size={10} /> Draft</>}
                  </span>
                </div>
                
                <div className="text-[13px] text-[color:var(--text-secondary)] flex items-center gap-3">
                  <span className="flex items-center gap-1"><Clock size={12} /> {formatDate(b.createdAt)}</span>
                  <span className="flex items-center gap-1"><User size={12} /> {b.author}</span>
                </div>

                <div className="text-[12px] text-[color:var(--text-muted)] [font-family:monospace] [background:var(--bg-soft)] py-1 px-2 rounded-sm w-fit">
                  /{b.slug}
                </div>

                <div className="flex-1"></div>

                <div className="card-actions">
                  <button className="icon-btn" title="Edit" onClick={() => openEdit(b)}>
                    <Pencil size={15} /> Edit
                  </button>
                  <button
                    className="icon-btn text-[#ef4444]"
                    title="Delete"
                    onClick={() => deleteBlog(b)}
                    disabled={deletingId === b._id}
                  >
                    {deletingId === b._id ? <Loader size={15} style={{ animation: "spin 1s linear infinite" }} /> : <Trash2 size={15} />} Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="overlay" onClick={() => setShowModal(false)}>
          <div className="modal max-w-[650px]" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">{editingId ? "Edit Blog" : "New Blog"}</h3>
              <button className="close-btn" onClick={() => setShowModal(false)}><X size={18} /></button>
            </div>
            
            <div className="overflow-y-auto pb-6">
              <div className="form-group">
                <label className="label">Title *</label>
                <input className="input" placeholder="E.g., 5 Ways to Grow Your Gym" value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })} />
              </div>
              
              <div className="form-group">
                <label className="label">Cover Image (Optional)</label>
                <div className="flex gap-2.5 items-center">
                  <input className="flex-1 py-2 px-3 [border:1px_dashed_var(--border-strong)] rounded-[10px] [background:var(--bg-soft)] cursor-pointer text-[color:var(--text-secondary)]" 
                    type="file" 
                    accept="image/*"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      try {
                        setUploadingImage(true);
                        const res = await saUploadImageApi(file);
                        setForm({ ...form, imageUrl: res.data.url });
                      } catch (error) {
                        showToast("Failed to upload image", "error");
                      } finally {
                        setUploadingImage(false);
                      }
                    }}
                    disabled={uploadingImage}
                  />
                  {uploadingImage && <Loader size={20} className="text-primary" style={{ animation: "spin 1s linear infinite" }} />}
                </div>
                {form.imageUrl && (
                  <div className="mt-2 flex items-center gap-3">
                    <img className="h-[60px] w-[100px] rounded-lg object-cover [border:1px_solid_var(--border-color)]" src={form.imageUrl} alt="Cover" />
                    <button className="icon-btn" onClick={() => setForm({ ...form, imageUrl: "" })} title="Remove Image">
                      <X size={14} /> Remove
                    </button>
                  </div>
                )}
              </div>

              <div className="form-group">
                <label className="label">Author *</label>
                <input className="input" placeholder="Author Name" value={form.author}
                  onChange={(e) => setForm({ ...form, author: e.target.value })} />
              </div>
              
              <div className="form-group">
                <label className="label">Content * (Supports markdown/text)</label>
                <textarea className="input h-[250px] [resize:vertical]" placeholder="Write your blog post here..." value={form.content}
                  onChange={(e) => setForm({ ...form, content: e.target.value })} />
              </div>

              <div className="form-group">
                <label className="label flex items-center gap-2.5 cursor-pointer mt-2">
                  <input className="w-[16px] h-[16px]" type="checkbox" checked={form.isPublished}
                    onChange={(e) => setForm({ ...form, isPublished: e.target.checked })} />
                  Publish immediately (visible to public)
                </label>
              </div>
            </div>

            <div className="modal-footer">
              <button className="cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="save-btn" onClick={saveBlog} disabled={saving}>
                {saving ? <Loader size={16} style={{ animation: "spin 1s linear infinite" }} /> : <Check size={16} />}
                {saving ? "Saving…" : "Save Blog"}
              </button>
            </div>
          </div>
        </div>
      )}
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
};



export default BlogManagement;

