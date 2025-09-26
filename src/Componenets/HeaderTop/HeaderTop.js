import React from "react";
import axios from "axios";
import { ENDPOINT, getAuthToken, api } from "../Services/Api";
import randomtrees_logo from "../Assets/random-trees-logo.png";
import logout from "../Assets/logout2.png";
import { ToastContainer, toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
function HeaderTop() {
  const navigateTest = useNavigate();
  const mainScreen = () => {
    navigateTest("/userlogin");
  };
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
        toast.error(error.response.data["detail"]["msg"], {
          position: toast.POSITION.TOP_CENTER,
        });
      }
    }
  }

  return (
    <>
      <div className="mainheader_bg">
        <div className="leftside">
          <img src={randomtrees_logo} alt=""></img>
          <div className="rightside">
            <div className="right_sub">
              <img src={logout} onClick={onLogout} alt=""></img>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default HeaderTop;
