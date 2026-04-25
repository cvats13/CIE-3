import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {

  const [post, setPost] = useState(null);
  const [username, setUsername] = useState("");
  const [comment, setComment] = useState("");

  const postId = "69ecc1e02a46efc4f09f10aa";

  useEffect(() => {
    fetchPost();
  }, []);

  const fetchPost = async () => {
    const res = await axios.get(`http://localhost:5000/post/${postId}`);
    setPost(res.data);
  };

  const likePost = async () => {
    if (!username) return alert("Enter your name first!");
    await axios.post(`http://localhost:5000/like/${postId}`, {
      username
    });
    fetchPost();
  };

  const commentPost = async () => {
    if (!username || !comment) return alert("Enter name & comment!");
    await axios.post(`http://localhost:5000/comment/${postId}`, {
      username,
      text: comment
    });
    setComment("");
    fetchPost();
  };

  if (!post) return <h2>Loading...</h2>;

  return (
    <div>

      {/* 🔷 NAVBAR */}
      <div className="navbar">
        <h2>My Social App</h2>
      </div>

      {/* 🔶 MAIN CONTENT */}
      <div className="container">

        <div className="post-card">

          <img src={require('./asset/image.jfif')} alt="post" className="post-img" />

          <h2>{post.content}</h2>

          {/* INPUTS */}
          <input
            type="text"
            placeholder="Enter your name"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="text"
            placeholder="Write a comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />

          <div className="buttons">
            <button onClick={likePost} className="like-btn">👍 Like</button>
            <button onClick={commentPost} className="comment-btn">💬 Comment</button>
          </div>

          {/* LIKES */}
          <h3>❤️ Likes ({post.likes.length})</h3>
          <div className="likes">
            {post.likes.slice(0, 10).map((l, i) => (
              <span key={i}>{l.username}</span>
            ))}
          </div>

          {/* COMMENTS */}
          <h3>💬 Comments ({post.comments.length})</h3>
          <div className="comments">
            {post.comments.slice(0, 4).map((c, i) => (
              <p key={i}><b>{c.username}</b>: {c.text}</p>
            ))}
          </div>

        </div>

      </div>

      {/* 🔻 FOOTER */}
      <div className="footer">
        <p>© 2026 My Social App | CIE-3 Project</p>
      </div>

    </div>
  );
}

export default App;