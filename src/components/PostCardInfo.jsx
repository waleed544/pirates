import React, { useState } from "react";
import CommentCard from "./commentCard";
import LikeCard from "./LikeCard";

function PostCardInfo({ Width, Height, Likes = [], Comments = [], onClose, userId,onDeleteComment,canEdit,onDeleteLike }) {
  const [activeTab, setActiveTab] = useState("likes"); // "likes" or "comments"

  return (
    <div
      className="postCardInfo bg-white shadow-lg rounded-t-xl z-50 transition-transform duration-500"
      style={{
        width: Width || "100%",
        height: Height ? 0.8 * Height : "80%",
      }}
    >
      {/* Tabs */}
      <div className="tab-bar">
        <button
          className={`tab-btn ${activeTab === "likes" ? "active" : ""}`}
          onClick={() => setActiveTab("likes")}
        >
          Likes
        </button>

        <button
          className={`tab-btn ${activeTab === "comments" ? "active" : ""}`}
          onClick={() => setActiveTab("comments")}
        >
          Comments
        </button>

        <button className="close-btn" onClick={onClose}>
          ❌
        </button>
      </div>

      {/* Content */}
      <div className="p-3 overflow-y-auto h-[calc(100%-3rem)]">
        {activeTab === "likes" && (
          <div>
            {Likes.length > 0 ? (
              Likes.map((c) => 
                 <LikeCard
                  key={c.id}
                  userId={userId}
                  postUserId={c.user_id}
                  id={c.id}
                  imgUrl={c.profilepic_url}
                  name={c.name}
                  canEdit={!canEdit?c.user_id==userId?true:false:true}
                  onDelete={onDeleteLike}
                />
            )
            ) : (
              <p className="text-gray-500">No likes yet</p>
            )}
          </div>
        )}

        {activeTab === "comments" && (
          <div>
            {Comments.length > 0 ? (
              Comments.map((c) => (
                <CommentCard
                  key={c.id}
                  userId={userId}
                  postUserId={c.user_id}
                  id={c.id}
                  imgUrl={c.profilepic_url}
                  name={c.name}
                  comment={c.content}
                  onDelete={onDeleteComment}
                  canEdit={!canEdit?c.user_id==userId?true:false:true}
                />
              ))
            ) : (
              <p className="text-gray-500">No comments yet</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default PostCardInfo;
