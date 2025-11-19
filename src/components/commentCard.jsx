import React from "react";
import axios from "axios";
import { useState,useEffect,useRef } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const deleteCommentUrl = `${process.env.REACT_APP_API_URL}/users/deleteCommentById`;


function CommentCard({userId,postUserId,id,imgUrl,name,comment,onDelete,canEdit=false}){
     const navigate = useNavigate();

    async function handleDeleteComment() {
        try{
            const result=await axios.post(deleteCommentUrl,{commentId:id});
            if(result.data.status=="Deleted Successfully"){
                console.log("comment Deleted Successfully");
                onDelete();
            }
            else{
                console.log("Failed Deleting Comment");
            }
        }catch(err){
            console.log("Failed Deleting Comment"+err);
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

    return(
        <div className="commentCard my-3">
         <div className="HomeCardInfo"  >
        <img
          onClick={handleToProfile}
          className="SmallProfilePic"
          style={{display: "inline-block"}}
          src={imgUrl?`${process.env.REACT_APP_API_URL}${imgUrl}`:"/assets/defprofilepic.PNG"}
        />
        <p className="padding" onClick={handleToProfile}>{name}</p>
        {canEdit && <button  className="endofdiv" onClick={handleDeleteComment}>
            <img  src="/assets/bin.png" alt="h" width="18px" height="18px" />
            </button>}
        </div>
            <p>{comment}</p>
        </div>
    )

}
export default CommentCard;