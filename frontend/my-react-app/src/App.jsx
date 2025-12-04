import React, { useState } from "react";
import axios from "axios";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://ciutjfcmgzmsfputwvlt.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNpdXRqZmNtZ3ptc2ZwdXR3dmx0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM3MDAxNDUsImV4cCI6MjA3OTI3NjE0NX0.ufmaW_5xIt8V8ppyThadodbok5REZUTDj_HAqqGD1Y0";
const supabase = createClient(supabaseUrl, supabaseKey);

const Upload = () => {
  const [Img, setImg] = useState(null);

  const handleFileChange = (e) => {
    setImg(e.target.files[0]);
  };

  async function save() {
    if (!Img) {
      alert("Please select an image first!");
      return;
    }

    try {
      // 1️⃣ Upload image to Supabase
        const { insta, error } = await supabase.storage
  .from("insta")
  .upload("insta_images/" + Img.name, Img);

      if (error) throw error;

      // 2️⃣ Get public URL
      const imageUrl = `${supabaseUrl}/storage/v1/object/public/insta/insta_images/${Img.name}`;
      console.log("Image URL:", imageUrl);

 
    } catch (err) {
      console.error("❌ Upload failed:", err);
      alert("Error uploading image. Check console for details.");
    }
  }

  return (
    <div className="bg-white min-h-screen flex flex-col items-center justify-center gap-4">
      <input type="file" onChange={handleFileChange} className="border p-2 rounded" />
      <button
        onClick={save}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Upload
      </button>
    </div>
  );
};

export default Upload;