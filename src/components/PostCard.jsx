import React, { use, useState, useEffect, useRef } from "react";
import axios from "axios";
import ImageUpload from "./ImageUpload";
import Spinner from "./Spinner";
import CommentCard from "./commentCard";
import PostCardInfo from "./PostCardInfo";

const deletePostUrl = `${process.env.REACT_APP_API_URL}/users/deletePost`;
const editPostUrl = `${process.env.REACT_APP_API_URL}/users/editPost`;
const likePostsUrl = `${process.env.REACT_APP_API_URL}/users/likePost`;
const getPostsLikesCountUrl = `${process.env.REACT_APP_API_URL}/users/getLikeCount`;
const makeCommentUrl = `${process.env.REACT_APP_API_URL}/users/makeComment`;
const getCommentsUrl = `${process.env.REACT_APP_API_URL}/users/getPostComments`;
const deleteLikeUrl = `${process.env.REACT_APP_API_URL}/users/deleteLikePost`;
const checkUserLikedPostUrl = `${process.env.REACT_APP_API_URL}/users/checkUserLikedPost`;
const getUsersLikedPostUrl = `${process.env.REACT_APP_API_URL}/users/getUsersLikedPost`;

const imageExtensions = [
  ".jpg",
  ".jpeg",
  ".png",
  ".gif",
  ".webp",
  ".pix",
  ".svg",
  ".bmp",
  ".tiff",
  ".tif",
  ".heic",
  ".heif",
];
const videExtensions = [
  ".mp4",
  ".mkv",
  ".mov",
  ".avi",
  ".webm",
  ".flv",
  ".wmv",
];

function PostCard({ userId, id, imageUrl, title, body, ondelte, onedit,canEdit=true,canEditAllComments=true}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(title);
  const [editBody, setEditBody] = useState(body);
  const [editFile, setEditFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const defaultRef = useRef(null);
  //new
  const [likes, setlikes] = useState(0);
  const [showComment, setShowComment] = useState(false);
  const [comment, setComment] = useState("");
  const [cardHeight, setCardHeight] = useState("auto");
  const [comments, setComments] = useState([]);
  const [liked, setLiked] = useState(false);
  const [openFullScreen, setOpenFullScreen] = useState(false);
  const [showInfo,setShowInfo]=useState(false);
  const[likedUsers,setLikedUsers]=useState([]);

  var mediaType = "";
  console.log("post Url is " + imageUrl);
  if (imageExtensions.some((ext) => imageUrl.toLowerCase().endsWith(ext)))
    mediaType = "image";
  else if (videExtensions.some((ext) => imageUrl.toLowerCase().endsWith(ext)))
    mediaType = "video";
  else mediaType = "Unknown Media Type";
  console.log("Media Type is " + mediaType);



  const getComments_ = async () => {
    try {
      const res = await axios.post(getCommentsUrl, { postId: id });
      if (res.data.status == "Successfully Grepping Comments") {
        setComments(res.data.data);
        console.log(res.data.status);
      } else {
        console.log(res.data.status);
      }
    } catch (error) {
      console.error("Failed to get Comments:", error);
    }
  };
  const getUsersLikedPost_ = async () => {
      try {
        const res = await axios.post(getUsersLikedPostUrl, { postId: id });
        setLikedUsers(res.data);
      } catch (error) {
        console.error("Failed to get Posts:", error);
      }
    };
      const minusAndRefreshLikes =async()=>{
    getUsersLikedPost_();
      setlikes((prev) => {
            return prev - 1;
          });
  }

  useEffect(() => {
    if (defaultRef.current) {
      setCardHeight(defaultRef.current.offsetHeight);
    }
  }, []);

  useEffect(() => {
    const getComments = async () => {
      try {
        const res = await axios.post(getCommentsUrl, { postId: id });
        if (res.data.status == "Successfully Grepping Comments") {
          setComments(res.data.data);
          console.log(res.data.status);
        } else {
          console.log(res.data.status);
        }
      } catch (error) {
        console.error("Failed to get Comments:", error);
      }
    };
    getComments();
  }, [id]);

  useEffect(() => {
    const getLikesCount = async () => {
      try {
        const res = await axios.post(getPostsLikesCountUrl, { postId: id });
        setlikes(Number(res.data));
      } catch (error) {
        console.error("Failed to get Posts:", error);
      }
    };
    getLikesCount();
  }, [id]);

    useEffect(() => {
    const getUsersLikedPost = async () => {
      try {
        const res = await axios.post(getUsersLikedPostUrl, { postId: id });
        setLikedUsers(res.data);
      } catch (error) {
        console.error("Failed to get Posts:", error);
      }
    };
    getUsersLikedPost();
  }, [id]);

  function handleCommentClick() {
    setShowComment((prev) => {
      if (showComment) return false;
      else return true;
    });
  }

  async function handleCommentPost() {
    if (comment == "") {
      console.log("Cant ADD eMPTY COMMENT");
      return;
    }
    const data = {
      postId: id,
      userId: userId,
      content: comment,
    };
    try {
      const result = await axios.post(makeCommentUrl, data);
      console.log(result.data.status);
      if (result.data.status == "Comment Added Successfully") {
        setComment("");
        getComments_();
      }
    } catch (err) {
      console.log("Error Making Comment" + err);
    }
  }
  async function checkUserLikedPost() {
    const data = {
      postId: id,
      userId: userId,
    };
    try {
      const result = await axios.post(checkUserLikedPostUrl, data);
      console.log(result.data);
      if (result.data == true) {
        return true;
      } else {
        return false;
      }
    } catch (err) {
      console.log("Error Liking" + err);
      return false;
    }
  }

  async function handleLikeClick() {
    const data = {
      postId: id,
      userId: userId,
    };
    if (!(await checkUserLikedPost())) {
      try {
        const result = await axios.post(likePostsUrl, data);
        console.log(result.data);
        if (result.data == "liked Successfully.") {
          setLiked(true);
          setlikes((prev) => {
            return prev + 1;
          });
        }
      } catch (err) {
        console.log("Error Liking" + err);
      }
    } else {
      try {
        const result = await axios.post(deleteLikeUrl, data);
        console.log(result.data);
        if (result.data == "Like Has Been Deleted.") {
          setLiked(false);
          setlikes((prev) => {
            return prev - 1;
          });
        } else {
          console.log("Error Deleting Like");
        }
      } catch (err) {
        console.log("Error Deleting Like" + err);
      }
    }
    getUsersLikedPost_();
  }

  const handleEditToggle = () => {
    setOpen(false);
    setIsEditing(!isEditing);
    setEditTitle(title);
    setEditBody(body);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleedit(id, editTitle, editBody);
    setIsEditing(false);
  };

  async function handleDelete(id) {
    const res = await axios.get(deletePostUrl + `/${id}`, {
      withCredentials: true,
    });
    console.log(res.data);
    ondelte(id);
  }
  async function handleedit(id, editTitle, editBody) {
    setLoading(true);
    const _formData = new FormData();
    _formData.append("title", editTitle);
    _formData.append("content", editBody);
    _formData.append("file", editFile);
    _formData.append("postId", id);
    const result = await axios.post(editPostUrl, _formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    console.log(result);
    const updatedimgurl = result.data.url;
    const post = {
      content: editBody,
      img_url: updatedimgurl,
      title: editTitle,
      id: id,
    };
    console.log("Sending To parent Post " + JSON.stringify(post));
    onedit(post);
    setLoading(false);
    return 1;
  }
  function toggleShowInfo(){
    setShowInfo((prev)=>{return prev?false:true})
  }
  if (loading) return <Spinner />;
  //  {loading && <Spinner />}
  return (
    <div>
      {openFullScreen && (
      <div className={ `lightbox ${openFullScreen ? "show" : ""}`} onClick={() => setOpenFullScreen(false)}>
        <img
          src={`${process.env.REACT_APP_API_URL}${imageUrl}`}
          alt="Card"
          className="lightbox-img"
        />
      </div>
    )}
    <div className="d-flex flex-column align-items-center  ">
      {/* Default view */}
      {!isEditing && (
        <div className="profile-card  relative">
          {!showComment && (
            <div ref={defaultRef}>
              {mediaType=="image"&& 
              <img
              className="profile-card-img "
              onClick={() => setOpenFullScreen(true)}
              src={`${process.env.REACT_APP_API_URL}${imageUrl}`}
              alt="Card"
               style={{ display: "block", maxWidth: "100%", height: "auto" }}
            />}
             {mediaType=="video"&&
              <video
              className="profile-card-img "
              src={`${process.env.REACT_APP_API_URL}${imageUrl}`}
               style={{ display: "block", maxWidth: "100%", height: "auto" }}
              controls
              loop
              >Not Suitable Video Format</video>}
              {canEdit &&<button
                className="kebab"
                onClick={() => setOpen((prev) => !prev)}
              >
                ⋮
              </button>}
               {showInfo && <PostCardInfo width={cardHeight} height={cardHeight ? `${0.8 * cardHeight}px` : "400px"}Likes={likedUsers} Comments={comments} onClose={toggleShowInfo}  userId={userId} onDeleteComment={getComments_} canEdit={canEdit} onDeleteLike={minusAndRefreshLikes} /> }

              <div className={`kebablist ${open ? "open" : ""}`}>
                <button className="kebab-item" onClick={handleEditToggle}>
                  Edit
                </button>
                <button className="kebab-item" onClick={() => handleDelete(id)}>
                  Delete
                </button>
                <button className="kebab-item" onClick={() => toggleShowInfo()}>
                  Info
                </button>
              </div>

              <div className="card-body">
                <h5 className="card-title">{title}</h5>
                <p className="card-text">{body}</p>
              </div>
              <div className="card-actions">
                <button className="btn btn-dark m-2" onClick={handleLikeClick}>
                  {likes}🤍
                </button>
                <button
                  className="btn btn-dark m-2 edit-btn"
                  onClick={handleCommentClick}
                >
                  🗨️
                </button>
              </div>
            </div>
          )}
          {showComment && (
            <div>
              <div
                className="comment-container"
                style={{
                  height: cardHeight ? `${0.8 * cardHeight}px` : "400px",
                }}
              >
                {comments.length > 0 ? (
                  comments.map((comment) => {
                    return (
                      <CommentCard
                        key={comment.id}
                        userId={userId}
                        postUserId={comment.user_id}
                        id={comment.id}
                        imgUrl={comment.profilepic_url}
                        name={comment.name}
                        comment={comment.content}
                        onDelete={getComments_}
                        canEdit={!canEdit?comment.user_id==userId?true:false:true}
                      />
                    );
                  })
                ) : (
                  <p>No Comments Add Now!</p>
                )}
              </div>
              <div className="commentSec">
                <textarea
                  className="form-control mb-2 mt-2"
                  placeholder="comment"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  // required
                  // style={{ "height": "100px" }}
                />
                <div className="card-actions">
                  <button
                    className="btn btn-light m-2 small-btn-home"
                    onClick={handleCommentPost}
                  >
                    Post
                  </button>
                  <button
                    className="btn btn-light m-2 small-btn-home"
                    onClick={handleCommentClick}
                  >
                    {" "}
                    Cancel{" "}
                  </button>
                </div>
              </div>{" "}
            </div>
          )}
        </div>
      )}

      {/* Edit form */}
      {isEditing && (
        <div className="card m-3 p-3">
         {mediaType=="image"&& <ImageUpload
            imageUrl={imageUrl}
            onFileFinished={(file) => {
              setEditFile(file);
              console.log("Edited file is" + file);
            }}
          />}
          {mediaType=="video"&& 
          <video
              className="profile-card-img "
              src={`${process.env.REACT_APP_API_URL}${imageUrl}`}
              controls
              loop
              >Not Suitable Video Format</video>}
          <form onSubmit={handleSubmit}>
            <input
              className="form-control mb-2"
              placeholder="Post Title"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              required
            />
            <textarea
              className="form-control mb-2"
              placeholder="Post Content"
              value={editBody}
              onChange={(e) => setEditBody(e.target.value)}
              required
              style={{ height: "100px" }}
            />
            <div className="d-flex justify-content-center">
              <button type="submit" className="btn btn-dark m-2">
                Update Post
              </button>
              <button
                type="button"
                className="btn btn-secondary m-2"
                onClick={handleEditToggle}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
    </div>
  );
}

export default PostCard;
