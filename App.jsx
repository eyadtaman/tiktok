import React, { useState, useRef } from "react";
import html2canvas from "html2canvas";
import "./styles.css";

export default function App() {
  const [username, setUsername] = useState("");
  const [comment, setComment] = useState("");
  const [likes, setLikes] = useState(0);
  const [time, setTime] = useState("");
  const [avatar, setAvatar] = useState(null);
  const commentRef = useRef(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setAvatar(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleDownload = async () => {
    if (commentRef.current) {
      const canvas = await html2canvas(commentRef.current);
      const link = document.createElement("a");
      link.download = "tiktok-comment.png";
      link.href = canvas.toDataURL();
      link.click();
    }
  };

  return (
    <div className="app">
      <h1 className="title">مولد تعليق تيك توك</h1>
      <div className="form-container">
        <input className="input" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="اسم المستخدم" />
        <textarea className="input" value={comment} onChange={(e) => setComment(e.target.value)} placeholder="التعليق" />
        <input className="input" type="number" value={likes} onChange={(e) => setLikes(e.target.value)} placeholder="عدد اللايكات" />
        <input className="input" value={time} onChange={(e) => setTime(e.target.value)} placeholder="منذ متى (مثل: 2d, 1w...)" />
        <input type="file" accept="image/*" onChange={handleImageUpload} className="input-file" />
      </div>
      <div ref={commentRef} className="comment-preview">
        <img src={avatar || "https://placehold.co/48x48"} alt="avatar" className="avatar" />
        <div className="comment-content">
          <div className="comment-header">
            <span className="username">{username || "username"}</span>
            <span className="dot">•</span>
            <span className="time">{time || "1d"}</span>
          </div>
          <div className="text">{comment || "هذا تعليق تجريبي 😂"}</div>
          <div className="likes">❤️ {likes || 0}</div>
        </div>
      </div>
      <button onClick={handleDownload} className="download-btn">تحميل الصورة</button>
    </div>
  );
}