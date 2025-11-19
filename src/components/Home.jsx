import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Header from "./Header";
import Profile from "./Profile";
import AddAccount from "./AddAccount";
import { Link } from "react-router-dom";
import Spinner from "./Spinner";
import PostCardHome from "./PostCardHome";
import { useLocation } from "react-router-dom";



const url = process.env.REACT_APP_API_URL;
const getPostsUrl = `${process.env.REACT_APP_API_URL}/users/getAllPosts`;
const chechUserInfoUrl = `${process.env.REACT_APP_API_URL}/users/checkUserHasInfo`;


function Home() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
   const { userid } = location.state || {}; 
   console.log("User Id is"+userid);

  useEffect(() => {
    if (userid) {
      setUser(userid);
      console.log("User Id is " + userid);
      const checkUserInfo=async()=>{
        try{
          const res=await axios.post(chechUserInfoUrl,{userId:userid});
          if(res.data=="HasInfo"){
            console.log("User Has Info Submitted");
          }else if(res.data=="HasNoInfo"){
             console.log("Has No Info Make it ");
             navigate("/addAccount", { state: { userid: userid } });
          }else{
           console.log(res.data);
           navigate("/SignUp");
          }
        } 
        catch(err){
          console.log("Error :"+err);
        }
      }
      checkUserInfo();
    } else {
      navigate("/SignUp");
    }
  }, [userid, navigate]);



  useEffect(() => {
     if (!user) return; // only fetch if user exists
    const getPosts = async () => {
      try {
        const res = await axios.get(getPostsUrl);
        console.log("All Posts Are :" + JSON.stringify(res.data.posts));
        setPosts(res.data.posts);
        setLoading(false);
      } catch (error) {
        console.error("Failed to get Posts:", error);
      }
    };
    getPosts();
  }, [user]);

  if (loading) return <Spinner />;

  return (
    <div className="gradient-background min-vh-100">
      {/* Navigation Bar */}
      <nav className="navbar sticky-top navbar-expand-lg navbar-light bg-light shadow-sm px-4">
        <Link
         className="navbar-brand fw-bold text-primary fs-3" 
         to="/"
         state={{ userid: userid }}
         >
          🏴‍☠️ Pirates
        </Link>

        {/* Toggler button (appears on mobile) */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Collapsible content */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link
               className="nav-link fw-semibold" 
               to="/"
               state={{ userid: userid }}
               >
                Home
              </Link>
            </li>
            <li className="nav-item">
              {user && (
                <Link
                  className="nav-link fw-semibold"
                  to="/profile"
                  state={{ userid: userid }}
                >
                  Profile
                </Link>
              )}
            </li>
            <li className="nav-item">
              <a
                className="nav-link fw-semibold"
                href="https://google.com"
                target="_blank"
                rel="noreferrer"
              >
                Google
              </a>
            </li>
            <li className="nav-item">
              <a
                className="nav-link fw-semibold"
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
              >
                YouTube
              </a>
            </li>
            <li className="nav-item">
              <Link
               className="nav-link fw-semibold" 
               to="/SignUp"
               >
                Logout
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      {/* Header */}
      <header className="text-center py-5">
        <h1 className="header">Welcome to Pirates</h1>
        <p className="fs-5 text-secondary">
          Where treasures are stories and posts are the loot!
        </p>
      </header>

      {/* Full-Width Posts Section */}
      <section className="px-3 py-2">
        <div className=" p-3 shadow-sm post-section ">
          <h3 className="text-primary fw-bold mb-4">Latest Posts</h3>
          {/* <div className="post-placeholder text-secondary text-center">
            <p className="fs-4">No posts yet... time to start the adventure!</p>
          </div> */}
          <div className="home-container">
            {posts.map((post)=>{
              return<PostCardHome
              key={post.id}
              id={post.id}
              profilePicUrl={post.profilepic_url}
              name={post.name}
              imageUrl={post.img_url}
              title={post.title}
              body={post.content}
              userId={userid}
              postUserId={post.user_id}
            />
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;