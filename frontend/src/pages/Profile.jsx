import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user, updateProfile, loading } = useAuth();
  const [formData, setFormData] = useState({
    bio: user?.profile?.bio || "",
    riskTolerance: user?.profile?.riskTolerance || "medium",
  });
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateProfile(formData);
      setMessage("Profile updated successfully.");
      setTimeout(() => setMessage(""), 3000);
    } catch {
      setMessage("Failed to update profile.");
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0f14] pt-20 pb-24">
      <div className="max-w-4xl mx-auto px-6">

        {/* HEADER */}
        <div className="mb-10">
          <h1 className="text-3xl font-semibold text-white">Profile Settings</h1>
          <p className="text-sm text-gray-400 mt-1">
            Manage your personal details and preferences
          </p>
        </div>

        {/* CARD */}
        <div className="bg-[#0f141b] border border-white/10 rounded-2xl p-8 shadow-xl">

          {/* STATUS MESSAGE */}
          {message && (
            <div
              className={`mb-6 px-4 py-3 rounded-lg text-sm font-medium ${
                message.includes("success")
                  ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                  : "bg-red-500/10 text-red-400 border border-red-500/30"
              }`}
            >
              {message}
            </div>
          )}

          {/* USER INFO */}
          <div className="grid md:grid-cols-2 gap-6 mb-10">
            <div>
              <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">
                Email
              </p>
              <p className="text-lg font-medium text-white">
                {user?.email}
              </p>
            </div>

            <div>
              <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">
                Name
              </p>
              <p className="text-lg font-medium text-white">
                {user?.name || "—"}
              </p>
            </div>
          </div>

          {/* FORM */}
          <form onSubmit={handleSubmit} className="space-y-8">
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-300">
                Bio
              </label>
              <textarea
                value={formData.bio}
                onChange={(e) =>
                  setFormData({ ...formData, bio: e.target.value })
                }
                rows={4}
                className="w-full rounded-lg bg-[#121822] border border-white/10 px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                placeholder="Tell us something about yourself..."
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium text-gray-300">
                Risk Preference
              </label>
              <select
                value={formData.riskTolerance}
                onChange={(e) =>
                  setFormData({ ...formData, riskTolerance: e.target.value })
                }
                className="w-full rounded-lg bg-[#121822] border border-white/10 px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="low">Low Risk (Conservative)</option>
                <option value="medium">Medium Risk (Balanced)</option>
                <option value="high">High Risk (Aggressive)</option>
              </select>
            </div>

            {/* ACTION */}
            <div className="flex justify-end pt-4">
              <button
                type="submit"
                disabled={loading}
                className="px-8 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 transition text-white font-medium disabled:opacity-50"
              >
                {loading ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
