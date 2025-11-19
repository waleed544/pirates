import React from "react";
import axios from "axios";
import { useState,useEffect,useRef } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const deleteLikeUrl = `${process.env.REACT_APP_API_URL}/users/deleteLikePostById`;


function LikeCard({userId,postUserId,id,imgUrl,name,canEdit=false,onDelete}){
    const navigate = useNavigate();

    async function handleDeleteLike(){
        try{
            const result=await axios.post(deleteLikeUrl,{likeId:id });
            if(result.data=="Like Has Been Deleted."){
                console.log("Like Has Been Deleted.");
                onDelete();
            }
            else{
                console.log("Failed Deleting like");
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
        {canEdit && <button  className="endofdiv" onClick={handleDeleteLike}>
            <img  src="/assets/bin.png" alt="h" width="18px" height="18px" />
            </button>}
        </div>
        </div>
    )

}
export default LikeCard;