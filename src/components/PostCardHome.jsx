import React from "react";
import { useState } from "react";
import { useEffect } from "react";
import { useRef } from "react";
import axios from "axios";
import CommentCard from "./commentCard";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import ProfileToOthers from "./ProfileToOthers";

const likePostsUrl = `${process.env.REACT_APP_API_URL}/users/likePost`;
const getPostsLikesCountUrl = `${process.env.REACT_APP_API_URL}/users/getLikeCount`;
const makeCommentUrl = `${process.env.REACT_APP_API_URL}/users/makeComment`;
const getCommentsUrl = `${process.env.REACT_APP_API_URL}/users/getPostComments`;
const deleteLikeUrl = `${process.env.REACT_APP_API_URL}/users/deleteLikePost`;
const checkUserLikedPostUrl = `${process.env.REACT_APP_API_URL}/users/checkUserLikedPost`;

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

function PostCardHome({
  id,
  profilePicUrl,
  name,
  imageUrl,
  title,
  body,
  userId,
  postUserId,
}) {
  const [likes, setlikes] = useState(0);
  const [showComment, setShowComment] = useState(false);
  const [comment, setComment] = useState("");
  const [cardHeight, setCardHeight] = useState("auto");
  const [cardWidth, setCardWidth] = useState("auto");
  const [comments, setComments] = useState([]);
  const [liked, setLiked] = useState(false);
  const [open, setOpen] = useState(false);
  const defaultRef = useRef(null);
  const navigate = useNavigate();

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




// useEffect(() => {
//   const interval = setInterval(() => {
//     if (defaultRef.current) {
//       setCardWidth(defaultRef.current.offsetWidth);
//       setCardHeight(defaultRef.current.offsetHeight);
//       console.log(
//         "Measured width:", defaultRef.current.offsetWidth,
//         "height:", defaultRef.current.offsetHeight
//       );
//     }
//   }, 500); // every 0.5s

//   return () => clearInterval(interval); // cleanup on unmount
// }, []);
useEffect(() => {
  if (!defaultRef.current) return;
  const updateSize = () => {
    if (defaultRef.current) {
      setCardWidth(defaultRef.current.offsetWidth);
      setCardHeight(defaultRef.current.offsetHeight);
      console.log(
        "Width:", defaultRef.current.offsetWidth,
        "Height:", defaultRef.current.offsetHeight
      );
    }
  };
  // Measure once
  updateSize();
  // Create observer
  const observer = new ResizeObserver(() => updateSize());
  observer.observe(defaultRef.current);
  return () => {
    if (defaultRef.current) observer.unobserve(defaultRef.current);
    observer.disconnect();
  };
}, []);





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
      console.log("Error Checking User Liked Post" + err);
      return null;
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
  }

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

  function handleToProfile() {
    if (userId != postUserId) {
      navigate("/ProfileToOthers", {
        state: { userid: userId, userToView: postUserId },
      });
    } else {
      navigate("/profile", { state: { userid: userId } });
    }
  }

  return (
    <div >
      {open && (
        <div
          className={`lightbox ${open ? "show" : ""}`}
          onClick={() => setOpen(false)}
        >
          <img
            src={`${process.env.REACT_APP_API_URL}${imageUrl}`}
            alt="Card"
            className="lightbox-img"
          />
        </div>
      )}
      <div className="home-card"  >
        {!showComment && (
          <div >
            <div ref={defaultRef} >
              <div onClick={handleToProfile} className="HomeCardInfo " >
                <img
                  className="SmallProfilePic"
                  src={
                    profilePicUrl
                      ? `${process.env.REACT_APP_API_URL}${profilePicUrl}`
                      : "/assets/defprofilepic.PNG"
                  }
                />
                <p>{name}</p>
              </div>
              {mediaType == "image" && (
                <>
                  <img
                    className="home-card-img"
                    src={`${process.env.REACT_APP_API_URL}${imageUrl}`}
                    alt="Card"
                    onClick={() => setOpen(true)}
                  />
                </>
              )}
              {mediaType == "video" && (
                <video
                  className="home-card-img"
                  src={`${process.env.REACT_APP_API_URL}${imageUrl}`}
                  controls
                  loop
                >
                  Not Suitable Video Format
                </video>
              )}
            </div>

            <div className="card-body">
              <h5 className="card-title">{title}</h5>
              <p className="card-text">{body}</p>
              <div className="card-actions">
                <button
                  className="btn btn-dark m-2 small-btn-home"
                  onClick={handleLikeClick}
                >
                  {likes}🤍
                </button>
                <button
                  className="btn btn-dark m-2 small-btn-home"
                  onClick={handleCommentClick}
                >
                  {" "}
                  🗨️{" "}
                </button>
              </div>
            </div>
          </div>
        )}
        {showComment && (
          <div style={{ width: "100%" }}>
            <div
              className="comment-container"
              style={{ height: .95*cardHeight, width: cardWidth }}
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
                      canEdit={comment.user_id == userId ? true : false}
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
    </div>
  );
}
export default PostCardHome;
