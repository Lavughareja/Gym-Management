import React, { useState } from "react";
import { User, KeyRound, X, Lock, Eye, EyeOff, Loader, Save } from "lucide-react";
import { changePasswordApi } from "@/features/auth/authApi";
import { updateProfileApi } from "@/features/auth/authApi";

interface Props {
  user: {
    id?: string;
    fullName: string;
    firstName?: string;
    lastName?: string;
    email: string;
    role: string;
    profilePicture?: string;
  };
  onClose: () => void;
  onSuccess?: (updatedUser?: any) => void;
}

const UserProfileModal: React.FC<Props> = ({ user, onClose, onSuccess }) => {
  const [activeTab, setActiveTab] = useState<"profile" | "password">("profile");

  // Password state
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [passLoading, setPassLoading] = useState(false);
  const [passError, setPassError] = useState("");
  const [passSuccess, setPassSuccess] = useState(false);

  // Profile State
  const [firstName, setFirstName] = useState(user.firstName || "");
  const [lastName, setLastName] = useState(user.lastName || "");
  const [email, setEmail] = useState(user.email || "");
  const [profileFile, setProfileFile] = useState<File | null>(null);
  const [profilePreview, setProfilePreview] = useState(user.profilePicture || "");
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileError, setProfileError] = useState("");
  const [profileSuccess, setProfileSuccess] = useState(false);

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPassError("");

    if (newPassword !== confirmPassword) {
      setPassError("New password and confirm password do not match.");
      return;
    }
    if (oldPassword === newPassword) {
      setPassError("New password cannot be the same as the old password.");
      return;
    }
    if (newPassword.length < 8) {
      setPassError("New password must be at least 8 characters.");
      return;
    }

    setPassLoading(true);
    try {
      await changePasswordApi(oldPassword, newPassword, confirmPassword);
      setPassSuccess(true);
      setTimeout(() => {
        onClose();
      }, 2000);
    } catch (err: any) {
      setPassError(err.message || "Failed to change password. Please check your old password.");
    } finally {
      setPassLoading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setProfileFile(file);
      setProfilePreview(URL.createObjectURL(file));
    }
  };

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileError("");
    setProfileLoading(true);

    try {
      const formData = new FormData();
      formData.append("firstName", firstName);
      formData.append("lastName", lastName);
      formData.append("email", email);
      if (profileFile) {
        formData.append("profilePicture", profileFile);
      }

      const res = await updateProfileApi(formData);
      
      setProfileSuccess(true);
      if (onSuccess) {
        onSuccess(res.data.user);
      }
      setTimeout(() => {
        setProfileSuccess(false);
        onClose();
      }, 1500);
    } catch (err: any) {
      setProfileError(err.response?.data?.message || err.message || "Failed to update profile.");
    } finally {
      setProfileLoading(false);
    }
  };

  const inputField = (label: string, value: string, setter: (val: string) => void, showObj?: boolean, setShowObj?: (val: boolean) => void) => (
    <div className="mb-4">
      <label className="block text-[0.85rem] font-semibold text-[color:var(--text-secondary)] mb-1.5">{label}</label>
      <div className="relative">
        <div className="absolute left-3 top-[50%] [transform:translateY(-50%)] text-[color:var(--text-muted)]">
          <Lock size={18} />
        </div>
        <input className="w-full pt-3 pr-3 pb-3 pl-10 [border:1px_solid_var(--border-color)] rounded-lg text-[0.95rem] [outline:none] [background:var(--bg-primary)] text-[color:var(--text-primary)]"
          type={showObj ? "text" : "password"}
          value={value}
          onChange={(e) => setter(e.target.value)}
          placeholder={`Enter ${label.toLowerCase()}`}
          required
        />
        {setShowObj && (
          <button className="absolute right-3 top-[50%] [transform:translateY(-50%)] [background:none] [border:none] cursor-pointer text-[color:var(--text-muted)]"
            type="button"
            onClick={() => setShowObj(!showObj)}
          >
            {showObj ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
    </div>
  );

  const getInitials = () => {
    if (firstName) return firstName.slice(0, 2).toUpperCase();
    if (user.fullName) return user.fullName.slice(0, 2).toUpperCase();
    return "U";
  };

  return (
    <div className="fixed top-0 left-0 right-0 bottom-0 [background:rgba(0,0,0,0.4)] [backdrop-filter:blur(4px)] flex items-center justify-center z-1000">
      <div className="[background:var(--bg-primary)] w-full max-w-[800px] rounded-2xl flex overflow-hidden [box-shadow:0_25px_50px_-12px_rgba(0,0,0,0.25)] min-h-[500px]">
        {/* Left Sidebar */}
        <div className="w-[240px] [background:var(--bg-secondary)] [border-right:1px_solid_var(--border-color)] py-6 px-4">
          <h3 className="text-[1.1rem] font-bold text-[color:var(--text-primary)] mb-6 pl-2">Settings</h3>
          
          <div className="flex flex-col gap-2">
            <button className="[border:none] cursor-pointer py-3 px-4 font-semibold text-[0.95rem] rounded-lg flex items-center gap-2.5 text-left [transition:all_0.2s]"
              onClick={() => setActiveTab("profile")}
              style={{ background: activeTab === "profile" ? "var(--primary-light)" : "none", color: activeTab === "profile" ? "var(--primary)" : "var(--text-secondary)" }}
            >
              <User size={18} /> User Details
            </button>
            <button className="[border:none] cursor-pointer py-3 px-4 font-semibold text-[0.95rem] rounded-lg flex items-center gap-2.5 text-left [transition:all_0.2s]"
              onClick={() => setActiveTab("password")}
              style={{ background: activeTab === "password" ? "var(--primary-light)" : "none", color: activeTab === "password" ? "var(--primary)" : "var(--text-secondary)" }}
            >
              <KeyRound size={18} /> Change Password
            </button>
          </div>
        </div>

        {/* Right Content */}
        <div className="flex-1 p-8 relative flex flex-col overflow-y-auto max-h-[80vh]">
          <div className="absolute top-4 right-4 w-[32px] h-[32px] flex items-center justify-center cursor-pointer text-[color:var(--text-secondary)] rounded-[50%] [background:var(--bg-secondary)] [border:1px_solid_var(--border-color)] [transition:all_0.2s_ease]" 
            onClick={onClose}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "var(--border-color)";
              e.currentTarget.style.color = "var(--text-primary)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "var(--bg-secondary)";
              e.currentTarget.style.color = "var(--text-secondary)";
            }}
          >
            <X size={18} strokeWidth={2.5} />
          </div>
          
          <h4 className="font-bold text-[1.1rem] mb-6 mt-0">
            {activeTab === "profile" ? "User Information" : "Security"}
          </h4>

          {activeTab === "profile" ? (
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-4 mb-1">
                <div className="w-[80px] h-[80px] rounded-[50%] text-white flex items-center justify-center text-[2rem] font-bold relative overflow-hidden" style={{ background: profilePreview ? "transparent" : "linear-gradient(135deg, var(--primary), var(--primary-hover))" }}>
                  {profilePreview ? (
                    <img className="w-full h-full object-cover" src={profilePreview} alt="Profile" />
                  ) : (
                    getInitials()
                  )}
                </div>
                <div>
                  <h4 className="text-[1.2rem] font-bold text-[color:var(--text-primary)] m-0">{firstName && lastName ? `${firstName} ${lastName}` : user.fullName}</h4>
                  <span className="text-[0.85rem] text-[color:var(--primary)] [background:var(--primary-light)] py-1 px-2 rounded-xl inline-block mt-1 font-semibold">
                    {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                  </span>
                </div>
              </div>

              <form onSubmit={handleProfileSubmit}>
                {profileError && (
                  <div className="[background:color-mix(in_srgb,#ef4444_14%,transparent)] [border:1px_solid_#fca5a5] rounded-lg py-2.5 px-3.5 mb-5 text-[#dc2626] text-[0.85rem]">
                    {profileError}
                  </div>
                )}
                
                {profileSuccess && (
                  <div className="[background:color-mix(in_srgb,#22c55e_14%,transparent)] [border:1px_solid_#86efac] rounded-lg py-2.5 px-3.5 mb-5 text-[#16a34a] text-[0.85rem]">
                    Profile updated successfully!
                  </div>
                )}

                <div className="[background:var(--bg-secondary)] [border:1px_solid_var(--border-color)] rounded-lg p-4 flex flex-col gap-4">
                  
                  <div className="flex gap-4">
                    <div className="flex-1">
                      <label className="block text-[0.85rem] font-semibold text-[color:var(--text-secondary)] mb-1.5">First Name</label>
                      <input className="w-full p-3 [border:1px_solid_var(--border-color)] rounded-lg text-[0.95rem] [outline:none] [background:var(--bg-primary)] text-[color:var(--text-primary)]"
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="First Name"
                      />
                    </div>
                    <div className="flex-1">
                      <label className="block text-[0.85rem] font-semibold text-[color:var(--text-secondary)] mb-1.5">Last Name</label>
                      <input className="w-full p-3 [border:1px_solid_var(--border-color)] rounded-lg text-[0.95rem] [outline:none] [background:var(--bg-primary)] text-[color:var(--text-primary)]"
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="Last Name"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[0.85rem] font-semibold text-[color:var(--text-secondary)] mb-1.5">Email Address</label>
                    <input className="w-full p-3 [border:1px_solid_var(--border-color)] rounded-lg text-[0.95rem] [outline:none] [background:var(--bg-primary)] text-[color:var(--text-primary)]"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email"
                    />
                  </div>

                  <div>
                    <label className="block text-[0.85rem] font-semibold text-[color:var(--text-secondary)] mb-1.5">Profile Picture</label>
                    <div className="flex items-center gap-3">
                      <input className="flex-1 p-2.5 [border:1px_solid_var(--border-color)] rounded-lg text-[0.95rem] [outline:none] [background:var(--bg-primary)] text-[color:var(--text-primary)]"
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                      />
                      {profileFile && (
                        <span className="text-[0.85rem] text-[color:var(--text-secondary)]">{profileFile.name}</span>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex gap-3 mt-4">
                    <button type="submit" className="btn-blue flex-1 justify-center p-3 flex items-center gap-2" disabled={profileLoading}>
                      {profileLoading ? <><Loader size={16} style={{ animation: "spin 1s linear infinite" }} /> Saving...</> : <><Save size={16} /> Save Changes</>}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-center">
              {passSuccess ? (
                <div className="text-center py-5 px-0">
                  <div className="w-[56px] h-[56px] rounded-[50%] [background:color-mix(in_srgb,#22c55e_14%,transparent)] flex items-center justify-center mt-0 mr-auto mb-4 ml-auto">
                    <span className="text-[1.5rem] text-[#16a34a]">✓</span>
                  </div>
                  <p className="font-semibold text-[#16a34a] text-[1.1rem]">Password changed successfully!</p>
                  <p className="text-[color:var(--text-muted)] text-[0.9rem] mt-2">You can now use your new password to sign in.</p>
                </div>
              ) : (
                <form onSubmit={handlePasswordSubmit}>
                  {passError && (
                    <div className="[background:color-mix(in_srgb,#ef4444_14%,transparent)] [border:1px_solid_#fca5a5] rounded-lg py-2.5 px-3.5 mb-5 text-[#dc2626] text-[0.85rem]">
                      {passError}
                    </div>
                  )}

                  {inputField("Old Password", oldPassword, setOldPassword, showOld, setShowOld)}
                  {inputField("New Password", newPassword, setNewPassword, showNew, setShowNew)}
                  {inputField("Confirm New Password", confirmPassword, setConfirmPassword, showConfirm, setShowConfirm)}

                  <div className="flex gap-3 mt-6">
                    <button type="submit" className="btn-blue flex-1 justify-center p-3 flex items-center gap-2" disabled={passLoading}>
                      {passLoading ? <><Loader size={16} style={{ animation: "spin 1s linear infinite" }} /> Updating...</> : "Update Password"}
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserProfileModal;
