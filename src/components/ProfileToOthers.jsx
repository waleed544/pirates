import React, { useEffect, useState } from "react";
import {
  CameraIcon,
  PencilIcon,
  PhoneIcon,
  UserIcon,
} from "@heroicons/react/24/solid";
import ProfileTop from "./ProfileTop";
import PostCard from "./PostCard";
import InfoCard from "./InfoCard";
import RightSidebar from "./RightSidebar";
import AddPost from "./AddPost";
import axios from "axios";
import { useLocation } from "react-router-dom";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import Spinner from "./Spinner";

const getPostUrl = `${process.env.REACT_APP_API_URL}/users/getUserPosts`;
const checkUserInfoUrl=`${process.env.REACT_APP_API_URL}/users/getInfo`;

function ProfileToOthers() {
  const navigate = useNavigate();
  const location = useLocation();
  const { userid,userToView } = location.state || {}; 
  console.log("UserID:", userid);
  console.log("UserToView:", userToView);
  const [posts, setPosts] = useState([]);
  const [userInfo,setUserInfo]=useState({});
  const [loading, setLoading] = useState(true); 

  

  useEffect(()=>{
    if(!userid){
       navigate("/SignUp");
       return;
    }
    const fetchUserInfo= async()=>{
      try{
      console.log("UserToView Id is"+userToView);
      const result=await axios.get(checkUserInfoUrl+`/${userToView}`);
      if(result.data.code==-1)
      {
      navigate("/addAccount", { state: { userid: userid } });
      }
      else if(result.data.code==-2)
      {
        navigate("/SignUp" );
      }
      else if(result.data.code==1){
        setUserInfo(result.data.datarr);
        console.log("User Info Is"+JSON.stringify(result.data.datarr));
      }
    }catch(err)
    {
      console.log("Error happened "+err);
    }
    finally{
      setLoading(false);
    }
    }
   fetchUserInfo();
  },[userid]);



  useEffect(() => {
    console.log("UserToView Id is"+userToView);
     if(!userid){
       navigate("/SignUp");
       return;
    }
    const fetchUserPosts = async () => {
      try {
        const res = await axios.get(getPostUrl + `/${userToView}`, {
          withCredentials: true,
        });
        console.log(res.data);

        console.log("res from api is" + JSON.stringify(res.data));
        if (Array.isArray(res.data)) {
          setPosts(res.data);
        } else {
          console.warn("Expected an array, got:", res.data);
          setPosts([]);
        }
      } catch (error) {
        console.error("Error Happened", error);
      }
    };
    fetchUserPosts();
  }, [userid]);



  if (loading) {
    return (
     <Spinner />
    );
  }





  


  return (
    <div className="gradient-background profile_main">
      <ProfileTop
        name={userInfo.name}
        photoSrc={userInfo.profilepic_url}
        backgroundSrc={userInfo.coverpic_url}
        userId={userToView}
        handleprofileupdate={console.log("Cant Edit other Profiles.")}
        handlecoverupdate={console.log("Cant Edit other Profiles.")}
        canEdit={false}
      />

      {/* 3-column layout */}
      <div className="profile_container">
        {/* Left */}
        <div className="left">
          <InfoCard
            phone={userInfo.phone}
            email={userInfo.email}
            age={userInfo.age}
            userId={userToView}
            handlechange={console.log("Cant Edit other Profiles.")}
            canEdit={false}
          />
        </div>

        {/* Middle — all posts stacked in a column */}
        <div className="flex flex-col gap-4 middle">
          {/* {posts[0] &&Array.isArray(posts) && */}
          {posts.length > 0
            ? posts.map((post) => (
                <PostCard
                  key={post.id}
                  userId={userid}
                  id={post.id}
                  imageUrl={post.img_url}
                  title={post.title}
                  body={post.content}
                  ondelte={console.log("Cant Edit other Profiles.")}
                  onedit={console.log("Cant Edit other Profiles.")}
                  canEdit={false}
                  canEditAllComments={false}
                />
              ))
            : (
            <h1 className="header">No Posts Yet... Add Now !</h1>)}
        </div>

        {/* Right */}
        <div className="bg-gray-100 p-4 right">
          <RightSidebar userId={userid} />
        </div>
      </div>
    </div>
  );
}

export default ProfileToOthers;
