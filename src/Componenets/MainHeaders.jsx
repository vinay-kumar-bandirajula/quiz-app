import React from "react";
import axios from "axios";
import { ENDPOINT, getAuthToken, api } from "./Services/Api";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import logout_icon from "./Assets/logout2.png";
import randomtrees_logo from "./Assets/random-trees-logo.png";
import "../Componenets/MainHeaders.css";
import { useState, useEffect } from "react";

export default function Mainheader() {
  const [username, setUsername] = useState("");

  const navigateTest = useNavigate();
  const mainScreen = () => {
    navigateTest("/userlogin");
  };

  useEffect(() => {
    const user_details = JSON.parse(localStorage.getItem("user-info"));
    if (user_details) {
      console.log(user_details["name"]);
      setUsername(user_details["name"]);
    }
  }, []);

  const lougoutURL = ENDPOINT + "logout";

  async function onLogout() {
    try {
      const logout_details = await api.get("logout");
      localStorage.removeItem("user-info");
      localStorage.removeItem("token");

      mainScreen();
    } catch (error) {
      if (error.code === "ERR_NETWORK") {
        toast.error("Something went wrong please try after sometime", {
          position: toast.POSITION.TOP_CENTER,
        });
      } else {
        console.log("error", error);
        console.log("error_details", error.response.data["detail"]["msg"]);
        // {if error. == 200:?
        toast.error(error.response.data["detail"]["msg"], {
          position: toast.POSITION.TOP_CENTER,
        });
      }
    }
  }

  return (
    <div>
      <ToastContainer />
      <div className="mainheader_bg">
        <div className="leftside">
          <img src={randomtrees_logo} alt=""></img>
          <div className="rightside">
            <div className="right_sub">
              <p>{username}</p>
              <img src={logout_icon} onClick={onLogout} alt=""></img>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
