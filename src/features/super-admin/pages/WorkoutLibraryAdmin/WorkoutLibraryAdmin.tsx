import './WorkoutLibraryAdmin.css';
import React, { useState, useEffect, useRef } from "react";
import {
  Plus, Pencil, Trash2, BookOpen, Video, X, Check, Loader,
  ChevronLeft, Eye, EyeOff, Dumbbell, Clock, Upload
} from "lucide-react";
import {
  saFetchCategoriesApi,
  saCreateCategoryApi,
  saUpdateCategoryApi,
  saDeleteCategoryApi,
  saFetchVideosApi,
  saCreateVideoApi,
  saUpdateVideoApi,
  saDeleteVideoApi,
  saUploadImageApi,
  saUploadVideoApi,
} from "@/features/super-admin/superAdminApi";

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────

interface Category {
  _id: string;
  name: string;
  coverImage: string;
  description: string;
  isPublished: boolean;
  videoCount: number;
  createdAt: string;
}

interface VideoItem {
  _id: string;
  title: string;
  videoUrl: string;
  thumbnailUrl: string;
  bodyPart: string;
  musclesTargeted: string[];
  difficulty: "beginner" | "intermediate" | "advanced";
  durationSecs: number;
  description: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// Blank form state
// ─────────────────────────────────────────────────────────────────────────────

const BLANK_CAT = { name: "", coverImage: "", description: "", isPublished: true };
const BLANK_VID = {
  title: "", videoUrl: "", thumbnailUrl: "", bodyPart: "",
  musclesTargeted: "", difficulty: "beginner" as "beginner" | "intermediate" | "advanced", durationSecs: 0, description: ""
};

const DIFFICULTY_COLORS = {
  beginner:     { bg: "#dcfce7", text: "#16a34a" },
  intermediate: { bg: "#fef3c7", text: "#d97706" },
  advanced:     { bg: "#fee2e2", text: "#dc2626" },
};

// ─────────────────────────────────────────────────────────────────────────────
// ImageUploader sub-component
// ─────────────────────────────────────────────────────────────────────────────

interface ImageUploaderProps {
  value: string;           // current URL (from Cloudinary or empty)
  onChange: (url: string) => void;
  label: string;
  required?: boolean;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ value, onChange, label, required }) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  const handleFile = async (file: File) => {
    if (!file.type.startsWith("image/")) return;
    setUploading(true);
    try {
      const res = await saUploadImageApi(file);
      onChange(res.data.url);
    } catch {
      alert("Image upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="mb-0">
      <label className="text-[13px] font-semibold text-[color:var(--text-secondary)] mb-1.5 block">
        {label}{required && " *"}
      </label>

      {/* Drop zone / pick button */}
      {!value && (
        <div className="rounded-xl py-6 px-5 text-center [transition:border-color_0.2s,background_0.2s]"
          onClick={() => !uploading && inputRef.current?.click()}
          onDrop={(e) => { e.preventDefault(); setDragOver(false); const f = e.dataTransfer.files[0]; if (f) handleFile(f); }}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          style={{ border: `2px dashed ${dragOver ? "var(--primary)" : "var(--border-strong)"}`, background: dragOver ? "color-mix(in srgb, #3b82f6 8%, transparent)" : "var(--bg-soft)", cursor: uploading ? "not-allowed" : "pointer" }}
        >
          {uploading ? (
            <><Loader size={24} className="text-primary" style={{ animation: "spin 1s linear infinite", marginBottom: 8 }} />
            <div className="text-[13px] text-[color:var(--text-secondary)]">Uploading to Cloudinary…</div></>
          ) : (
            <><Upload size={24} className="text-[color:var(--text-muted)]" style={{ marginBottom: 8 }} />
            <div className="text-[13px] font-semibold text-[color:var(--text-secondary)] mb-1">Click or drag & drop image</div>
            <div className="text-[11px] text-[color:var(--text-muted)]">JPG, PNG, WEBP · Max 5MB</div></>
          )}
        </div>
      )}

      {/* Preview */}
      {value && (
        <div className="relative">
          <img className="w-full h-[140px] object-cover rounded-[10px] [border:1px_solid_var(--border-color)] block"
            src={value} alt="preview"
          />
          <button className="absolute top-2 right-2 [background:rgba(0,0,0,0.6)] [border:none] rounded-[50%] text-[#fff] w-[28px] h-[28px] flex items-center justify-center cursor-pointer"
            type="button"
            onClick={() => { onChange(""); }}
            title="Remove image"
          >
            <X size={14} />
          </button>
          <button className="absolute bottom-2 right-2 [background:rgba(0,0,0,0.55)] [border:none] rounded-lg text-[#fff] text-[11px] font-semibold py-1 px-2.5 flex items-center gap-1"
            type="button"
            onClick={() => inputRef.current?.click()}
            style={{ cursor: uploading ? "not-allowed" : "pointer" }}
            disabled={uploading}
          >
            {uploading ? <Loader size={12} style={{ animation: "spin 1s linear infinite" }} /> : <Upload size={12} />}
            {uploading ? "Uploading…" : "Replace"}
          </button>
        </div>
      )}

      <input className="hidden"
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); e.target.value = ""; }}
      />
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// VideoUploader sub-component
// ─────────────────────────────────────────────────────────────────────────────

interface VideoUploaderProps {
  value: string;
  onChange: (url: string) => void;
  label: string;
  required?: boolean;
}

const VideoUploader: React.FC<VideoUploaderProps> = ({ value, onChange, label, required }) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [dragOver, setDragOver] = useState(false);

  const handleFile = async (file: File) => {
    if (!file.type.startsWith("video/")) return;
    setUploading(true);
    setProgress(0);
    try {
      const res = await saUploadVideoApi(file, (p) => setProgress(p));
      onChange(res.data.url);
    } catch {
      alert("Video upload failed. Please try again.");
    } finally {
      setUploading(false);
      setProgress(0);
    }
  };

  return (
    <div className="mb-0">
      <label className="text-[13px] font-semibold text-[color:var(--text-secondary)] mb-1.5 block">
        {label}{required && " *"}
      </label>

      {/* Drop zone / pick button */}
      {!value && (
        <div className="rounded-xl py-6 px-5 text-center [transition:border-color_0.2s,background_0.2s]"
          onClick={() => !uploading && inputRef.current?.click()}
          onDrop={(e) => { e.preventDefault(); setDragOver(false); const f = e.dataTransfer.files[0]; if (f) handleFile(f); }}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          style={{ border: `2px dashed ${dragOver ? "var(--primary)" : "var(--border-strong)"}`, background: dragOver ? "color-mix(in srgb, #3b82f6 8%, transparent)" : "var(--bg-soft)", cursor: uploading ? "not-allowed" : "pointer" }}
        >
          {uploading ? (
            <><Loader size={24} className="text-primary" style={{ animation: "spin 1s linear infinite", marginBottom: 8 }} />
            <div className="text-[13px] text-[color:var(--text-secondary)] mb-1">Uploading video... {progress}%</div>
            <div className="w-full [background:var(--border-color)] rounded-sm h-[6px] overflow-hidden mt-2">
              <div className="h-full bg-primary [transition:width_0.2s]" style={{ width: `${progress}%` }} />
            </div></>
          ) : (
            <><Upload size={24} className="text-[color:var(--text-muted)]" style={{ marginBottom: 8 }} />
            <div className="text-[13px] font-semibold text-[color:var(--text-secondary)] mb-1">Click or drag & drop video</div>
            <div className="text-[11px] text-[color:var(--text-muted)]">MP4, WEBM · Max 50MB</div></>
          )}
        </div>
      )}

      {/* Preview */}
      {value && (
        <div className="relative">
          <video className="w-full h-[180px] object-contain rounded-[10px] [border:1px_solid_var(--border-color)] block [background:#000]"
            src={value} controls
          />
          <button className="absolute top-2 right-2 [background:rgba(0,0,0,0.6)] [border:none] rounded-[50%] text-[#fff] w-[28px] h-[28px] flex items-center justify-center cursor-pointer z-10"
            type="button"
            onClick={() => { onChange(""); }}
            title="Remove video"
          >
            <X size={14} />
          </button>
        </div>
      )}

      <input className="hidden"
        ref={inputRef}
        type="file"
        accept="video/*"
        onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); e.target.value = ""; }}
      />
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// WorkoutLibrary Page
// ─────────────────────────────────────────────────────────────────────────────

const WorkoutLibrary: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [selectedCat, setSelectedCat] = useState<Category | null>(null);
  const [loading, setLoading] = useState(false);
  const [videosLoading, setVideosLoading] = useState(false);

  // Category modal
  const [showCatModal, setShowCatModal] = useState(false);
  const [catForm, setCatForm] = useState(BLANK_CAT);
  const [editingCatId, setEditingCatId] = useState<string | null>(null);
  const [catSaving, setCatSaving] = useState(false);

  // Video modal
  const [showVidModal, setShowVidModal] = useState(false);
  const [vidForm, setVidForm] = useState(BLANK_VID);
  const [editingVidId, setEditingVidId] = useState<string | null>(null);
  const [vidSaving, setVidSaving] = useState(false);

  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // ── Data Fetching ─────────────────────────────────────────────────────────

  const showToast = (msg: string, type: "success" | "error" = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const loadCategories = async () => {
    setLoading(true);
    try {
      const res = await saFetchCategoriesApi();
      setCategories(res.data.categories || []);
    } catch {
      showToast("Failed to load categories", "error");
    } finally {
      setLoading(false);
    }
  };

  const loadVideos = async (catId: string) => {
    setVideosLoading(true);
    try {
      const res = await saFetchVideosApi(catId);
      setVideos(res.data.videos || []);
    } catch {
      showToast("Failed to load videos", "error");
    } finally {
      setVideosLoading(false);
    }
  };

  useEffect(() => { loadCategories(); }, []);
  useEffect(() => {
    if (selectedCat) loadVideos(selectedCat._id);
    else setVideos([]);
  }, [selectedCat]);

  // ── Category CRUD ─────────────────────────────────────────────────────────

  const openAddCat = () => {
    setCatForm(BLANK_CAT);
    setEditingCatId(null);
    setShowCatModal(true);
  };

  const openEditCat = (cat: Category) => {
    setCatForm({ name: cat.name, coverImage: cat.coverImage, description: cat.description, isPublished: cat.isPublished });
    setEditingCatId(cat._id);
    setShowCatModal(true);
  };

  const saveCat = async () => {
    if (!catForm.name.trim() || !catForm.coverImage.trim()) {
      showToast("Name and Cover Image URL are required", "error");
      return;
    }
    setCatSaving(true);
    try {
      if (editingCatId) {
        await saUpdateCategoryApi(editingCatId, catForm);
        showToast("Category updated!");
      } else {
        await saCreateCategoryApi(catForm);
        showToast("Category created!");
      }
      setShowCatModal(false);
      loadCategories();
      if (selectedCat && editingCatId === selectedCat._id) {
        setSelectedCat((prev) => prev ? { ...prev, ...catForm } : null);
      }
    } catch {
      showToast("Save failed", "error");
    } finally {
      setCatSaving(false);
    }
  };

  const deleteCat = async (cat: Category) => {
    if (!confirm(`Delete category "${cat.name}" and ALL its videos?`)) return;
    setDeletingId(cat._id);
    try {
      await saDeleteCategoryApi(cat._id);
      showToast("Category deleted");
      if (selectedCat?._id === cat._id) setSelectedCat(null);
      loadCategories();
    } catch {
      showToast("Delete failed", "error");
    } finally {
      setDeletingId(null);
    }
  };

  // ── Video CRUD ────────────────────────────────────────────────────────────

  const openAddVid = () => {
    setVidForm(BLANK_VID);
    setEditingVidId(null);
    setShowVidModal(true);
  };

  const openEditVid = (v: VideoItem) => {
    setVidForm({
      title: v.title,
      videoUrl: v.videoUrl,
      thumbnailUrl: v.thumbnailUrl || "",
      bodyPart: v.bodyPart,
      musclesTargeted: v.musclesTargeted?.join(", ") || "",
      difficulty: v.difficulty || "beginner",
      durationSecs: v.durationSecs || 0,
      description: v.description || "",
    });
    setEditingVidId(v._id);
    setShowVidModal(true);
  };

  const saveVid = async () => {
    if (!vidForm.title.trim() || !vidForm.videoUrl.trim() || !vidForm.bodyPart.trim()) {
      showToast("Title, Video URL and Body Part are required", "error");
      return;
    }
    if (!selectedCat) return;
    setVidSaving(true);
    const payload = {
      ...vidForm,
      musclesTargeted: vidForm.musclesTargeted.split(",").map((s) => s.trim()).filter(Boolean),
    };
    try {
      if (editingVidId) {
        await saUpdateVideoApi(editingVidId, payload);
        showToast("Video updated!");
      } else {
        await saCreateVideoApi(selectedCat._id, payload);
        showToast("Video added!");
      }
      setShowVidModal(false);
      loadVideos(selectedCat._id);
      loadCategories(); // refresh counts
    } catch {
      showToast("Save failed", "error");
    } finally {
      setVidSaving(false);
    }
  };

  const deleteVid = async (v: VideoItem) => {
    if (!confirm(`Delete video "${v.title}"?`)) return;
    setDeletingId(v._id);
    try {
      await saDeleteVideoApi(v._id);
      showToast("Video deleted");
      if (selectedCat) loadVideos(selectedCat._id);
      loadCategories();
    } catch {
      showToast("Delete failed", "error");
    } finally {
      setDeletingId(null);
    }
  };

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    <div className="page">

      {/* Toast */}
      {toast && (
        <div className="toast" style={{background: toast.type === "success" ? "#16a34a" : "#dc2626" }}>
          {toast.type === "success" ? <Check size={16} /> : <X size={16} />} {toast.msg}
        </div>
      )}

      {/* Header */}
      <div className="header">
        <div className="header-left">
          {selectedCat ? (
            <>
              <button className="back-btn" onClick={() => setSelectedCat(null)}>
                <ChevronLeft size={18} />
              </button>
              <div>
                <div className="page-title">
                  <BookOpen size={20} className="text-primary" />
                  {selectedCat.name}
                </div>
                <div className="page-sub">{videos.length} exercise{videos.length !== 1 ? "s" : ""}</div>
              </div>
            </>
          ) : (
            <div>
              <div className="page-title"><BookOpen size={20} className="text-primary" /> Workout Videos</div>
              <div className="page-sub">{categories.length} categor{categories.length !== 1 ? "ies" : "y"}</div>
            </div>
          )}
        </div>
        <button
          className="add-btn"
          onClick={selectedCat ? openAddVid : openAddCat}
        >
          <Plus size={18} />
          {selectedCat ? "Add Exercise" : "Add Category"}
        </button>
      </div>

      {/* ── Categories View ─────────────────────────────────────────────── */}
      {!selectedCat && (
        loading ? (
          <div className="center"><Loader size={32} className="text-primary" style={{ animation: "spin 1s linear infinite" }} /></div>
        ) : categories.length === 0 ? (
          <div className="empty">
            <BookOpen size={48} className="text-[color:var(--text-muted)]" />
            <h3 className="mt-3 mr-0 mb-1 ml-0 text-[color:var(--text-secondary)]">No Categories Yet</h3>
            <p className="text-[color:var(--text-muted)] text-[14px]">Create your first workout category to get started.</p>
            <button className="add-btn" onClick={openAddCat}><Plus size={16} /> Add Category</button>
          </div>
        ) : (
          <div className="cat-grid">
            {categories.map((cat) => (
              <div key={cat._id} className="cat-card" onClick={() => setSelectedCat(cat)}>
                <div className="cat-img-wrap">
                  <img
                    src={cat.coverImage}
                    alt={cat.name}
                    className="cat-img"
                    onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400"; }}
                  />
                  <div className="cat-overlay">
                    {!cat.isPublished && (
                      <span className="draft-badge"><EyeOff size={10} /> Draft</span>
                    )}
                  </div>
                </div>
                <div className="cat-body">
                  <div className="cat-name">{cat.name}</div>
                  <div className="cat-meta">
                    <span className="cat-count"><Video size={12} /> {cat.videoCount} video{cat.videoCount !== 1 ? "s" : ""}</span>
                    <span className="pub-badge" style={{background: cat.isPublished ? "color-mix(in srgb, #22c55e 14%, transparent)" : "var(--bg-subtle)", color: cat.isPublished ? "#16a34a" : "var(--text-secondary)" }}>
                      {cat.isPublished ? <><Eye size={10} /> Published</> : <><EyeOff size={10} /> Draft</>}
                    </span>
                  </div>
                  {cat.description && <div className="cat-desc">{cat.description}</div>}
                </div>
                <div className="cat-actions" onClick={(e) => e.stopPropagation()}>
                  <button className="icon-btn" title="Edit" onClick={() => openEditCat(cat)}>
                    <Pencil size={15} />
                  </button>
                  <button
                    className="icon-btn text-[#ef4444]"
                    title="Delete"
                    onClick={() => deleteCat(cat)}
                    disabled={deletingId === cat._id}
                  >
                    {deletingId === cat._id ? <Loader size={15} style={{ animation: "spin 1s linear infinite" }} /> : <Trash2 size={15} />}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )
      )}

      {/* ── Videos View ─────────────────────────────────────────────────── */}
      {selectedCat && (
        videosLoading ? (
          <div className="center"><Loader size={32} className="text-primary" style={{ animation: "spin 1s linear infinite" }} /></div>
        ) : videos.length === 0 ? (
          <div className="empty">
            <Video size={48} className="text-[color:var(--text-muted)]" />
            <h3 className="mt-3 mr-0 mb-1 ml-0 text-[color:var(--text-secondary)]">No Exercises Yet</h3>
            <p className="text-[color:var(--text-muted)] text-[14px]">Add your first exercise to this category.</p>
            <button className="add-btn" onClick={openAddVid}><Plus size={16} /> Add Exercise</button>
          </div>
        ) : (
          <div className="vid-list">
            {videos.map((v, idx) => {
              const diff = DIFFICULTY_COLORS[v.difficulty] || DIFFICULTY_COLORS.beginner;
              return (
                <div key={v._id} className="vid-card">
                  <div className="vid-num">{idx + 1}</div>
                  {v.thumbnailUrl ? (
                    <img src={v.thumbnailUrl} alt={v.title} className="vid-thumb"
                      onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
                  ) : (
                    <div className="vid-thumb-placeholder"><Video size={24} className="text-[color:var(--text-muted)]" /></div>
                  )}
                  <div className="vid-info">
                    <div className="vid-title">{v.title}</div>
                    <div className="vid-meta">
                      <span className="meta-chip"><Dumbbell size={11} /> {v.bodyPart}</span>
                      {v.durationSecs > 0 && (
                        <span className="meta-chip"><Clock size={11} /> {Math.round(v.durationSecs / 60)}m</span>
                      )}
                      <span className="meta-chip" style={{background: diff.bg, color: diff.text }}>
                        {v.difficulty}
                      </span>
                    </div>
                    {v.musclesTargeted?.length > 0 && (
                      <div className="muscles">
                        {v.musclesTargeted.map((m) => (
                          <span key={m} className="muscle-pill">{m}</span>
                        ))}
                      </div>
                    )}
                    {v.description && <div className="vid-desc">{v.description}</div>}
                  </div>
                  <div className="vid-actions">
                    <button className="icon-btn" title="Edit" onClick={() => openEditVid(v)}>
                      <Pencil size={15} />
                    </button>
                    <button
                      className="icon-btn text-[#ef4444]"
                      title="Delete"
                      onClick={() => deleteVid(v)}
                      disabled={deletingId === v._id}
                    >
                      {deletingId === v._id ? <Loader size={15} style={{ animation: "spin 1s linear infinite" }} /> : <Trash2 size={15} />}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )
      )}

      {/* ── Category Modal ────────────────────────────────────────────────── */}
      {showCatModal && (
        <div className="overlay" onClick={() => setShowCatModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">{editingCatId ? "Edit Category" : "New Category"}</h3>
              <button className="close-btn" onClick={() => setShowCatModal(false)}><X size={18} /></button>
            </div>

            <div className="form-group">
              <label className="label">Category Name *</label>
              <input className="input" placeholder="e.g. Shoulder" value={catForm.name}
                onChange={(e) => setCatForm({ ...catForm, name: e.target.value })} />
            </div>

            <div className="form-group">
              <ImageUploader
                label="Cover Image"
                required
                value={catForm.coverImage}
                onChange={(url) => setCatForm({ ...catForm, coverImage: url })}
              />
            </div>

            <div className="form-group">
              <label className="label">Description</label>
              <textarea className="input h-[80px] [resize:vertical]" placeholder="Short description..." value={catForm.description}
                onChange={(e) => setCatForm({ ...catForm, description: e.target.value })} />
            </div>

            <div className="form-group">
              <label className="label flex items-center gap-2.5 cursor-pointer">
                <input className="w-[16px] h-[16px]" type="checkbox" checked={catForm.isPublished}
                  onChange={(e) => setCatForm({ ...catForm, isPublished: e.target.checked })} />
                Published (visible to members)
              </label>
            </div>

            <div className="modal-footer">
              <button className="cancel-btn" onClick={() => setShowCatModal(false)}>Cancel</button>
              <button className="save-btn" onClick={saveCat} disabled={catSaving}>
                {catSaving ? <Loader size={16} style={{ animation: "spin 1s linear infinite" }} /> : <Check size={16} />}
                {catSaving ? "Saving…" : "Save Category"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Video Modal ───────────────────────────────────────────────────── */}
      {showVidModal && (
        <div className="overlay" onClick={() => setShowVidModal(false)}>
          <div className="modal max-w-[560px]" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">{editingVidId ? "Edit Exercise" : "Add Exercise"}</h3>
              <button className="close-btn" onClick={() => setShowVidModal(false)}><X size={18} /></button>
            </div>

            <div className="form-row">
              <div className="form-group flex-1">
                <label className="label">Exercise Title *</label>
                <input className="input" placeholder="e.g. Shoulder Press" value={vidForm.title}
                  onChange={(e) => setVidForm({ ...vidForm, title: e.target.value })} />
              </div>
              <div className="form-group flex-1">
                <label className="label">Body Part *</label>
                <input className="input" placeholder="e.g. Shoulder" value={vidForm.bodyPart}
                  onChange={(e) => setVidForm({ ...vidForm, bodyPart: e.target.value })} />
              </div>
            </div>

            <div className="form-group">
              <VideoUploader
                label="Video File"
                required
                value={vidForm.videoUrl}
                onChange={(url) => setVidForm({ ...vidForm, videoUrl: url })}
              />
            </div>

            <div className="form-group">
              <ImageUploader
                label="Thumbnail Image (optional)"
                value={vidForm.thumbnailUrl}
                onChange={(url) => setVidForm({ ...vidForm, thumbnailUrl: url })}
              />
            </div>

            <div className="form-group">
              <label className="label">Muscles Targeted (comma-separated)</label>
              <input className="input" placeholder="e.g. Front Deltoid, Side Deltoid, Trapezius"
                value={vidForm.musclesTargeted}
                onChange={(e) => setVidForm({ ...vidForm, musclesTargeted: e.target.value })} />
            </div>

            <div className="form-row">
              <div className="form-group flex-1">
                <label className="label">Difficulty</label>
                <select className="input" value={vidForm.difficulty}
                  onChange={(e) => setVidForm({ ...vidForm, difficulty: e.target.value as any })}>
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>
              <div className="form-group flex-1">
                <label className="label">Duration (seconds)</label>
                <input type="number" className="input" placeholder="e.g. 180"
                  value={vidForm.durationSecs || ""}
                  onChange={(e) => setVidForm({ ...vidForm, durationSecs: Number(e.target.value) })} />
              </div>
            </div>

            <div className="form-group">
              <label className="label">Description / Notes</label>
              <textarea className="input h-[80px] [resize:vertical]"
                placeholder="Key form tips, notes about this exercise..."
                value={vidForm.description}
                onChange={(e) => setVidForm({ ...vidForm, description: e.target.value })} />
            </div>

            <div className="modal-footer">
              <button className="cancel-btn" onClick={() => setShowVidModal(false)}>Cancel</button>
              <button className="save-btn" onClick={saveVid} disabled={vidSaving}>
                {vidSaving ? <Loader size={16} style={{ animation: "spin 1s linear infinite" }} /> : <Check size={16} />}
                {vidSaving ? "Saving…" : "Save Exercise"}
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Styles
// ─────────────────────────────────────────────────────────────────────────────



export default WorkoutLibrary;
