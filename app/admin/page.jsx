"use client";

import { useState } from "react";
import { upload } from "@vercel/blob/client";

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [title, setTitle] = useState("");
  const [cat, setCat] = useState("Dota2");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === "chroma2026xyz") {
      setIsAuthenticated(true);
      setMessage("");
    } else {
      setMessage("Nuuts ug buruu baina!");
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;

    setLoading(true);
    setMessage("");

    try {
      // 1. Browser-оос шууд Vercel Blob руу upload хийх
      const newBlob = await upload(file.name, file, {
        access: "public",
        handleUrl: "/api/upload", // Энэ нь API route-оор дамжуулан token шалгах зориулалттай
      });

      // 2. Blob руу амжилттай орсон бол мэдээллээ database эсвэл бусад руу хадгалах хүсэлт явуулах
      const res = await fetch("/api/images", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          url: newBlob.url,
          title,
          cat,
          password, // Нууц үгээ хамт явуулж байна
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setMessage("Amjilttai upload hiigdlee!");
        setTitle("");
        setFile(null);
      } else {
        setMessage(data.error || "aldaa garlaa.");
      }
    } catch (err) {
      setMessage("Samiin aldaa garlaa: " + (err.message || ""));
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white text-black">
        <form onSubmit={handleLogin} className="flex flex-col gap-4 p-8 border border-neutral-200 w-80">
          <h1 className="text-xl font-bold uppercase tracking-wider">Admin Login</h1>
          <input
            type="password"
            placeholder="Admin Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="p-2 border border-neutral-300 text-black"
          />
          <button type="submit" className="bg-black text-white p-2 uppercase text-sm tracking-wider">
            Nevtreh
          </button>
          {message && <p className="text-red-500 text-sm">{message}</p>}
        </form>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-white text-black p-4">
      <form onSubmit={handleUpload} className="flex flex-col gap-4 p-8 border border-neutral-200 w-96">
        <h1 className="text-xl font-bold uppercase tracking-wider">Upload New Image</h1>
        
        <input
          type="text"
          placeholder="Image Title (e.g. Arcana)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="p-2 border border-neutral-300"
          required
        />

        <select
          value={cat}
          onChange={(e) => setCat(e.target.value)}
          className="p-2 border border-neutral-300 bg-white"
        >
          <option value="Dog">Dog</option>
          <option value="Cat">Cat</option>
          <option value="Butterfly">Butterfly</option>
          <option value="Dota2">Dota2</option>
        </select>

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files[0])}
          className="p-2 border border-neutral-300 text-sm"
          required
        />

        <button
          type="button"
          onClick={() => {
            setIsAuthenticated(false);
            setPassword("");
          }}
          className="text-xs text-neutral-500 underline text-right"
        >
          Гарах (Logout)
        </button>

        <button
          type="submit"
          disabled={loading}
          className="bg-black text-white p-2 uppercase text-sm tracking-wider disabled:bg-neutral-400"
        >
          {loading ? "Uploading..." : "Upload to Vercel Blob"}
        </button>

        {message && <p className="text-sm font-medium">{message}</p>}
      </form>
    </div>
  );
} 