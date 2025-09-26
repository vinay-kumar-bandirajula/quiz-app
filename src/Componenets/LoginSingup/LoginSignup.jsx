import React from "react";
import axios from "axios";
import { api } from "../Services/Api";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import "./LoginSignup.css";
import { useState, useEffect } from "react";

import user_icon from "../Assets/user.png";
import email_icon from "../Assets/email.png";
import password_icon from "../Assets/padlock.png";

export const LoginSignup = () => {
  useEffect(() => {
    if (localStorage.getItem("user-info")) {
      navigateTest("/mainscreen");
    }
  }, []);

  const [action, setAction] = useState("Login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [role, setRole] = useState("user");

  // const loginURL = "http://127.0.0.1:8000/api/v1/login"
  // const siginURL = "http://localhost:8000/api/v1/userregistration"

  // use `api` instance with relative paths (baseURL from environment)

  const navigateTest = useNavigate();
  const mainScreen = () => {
    navigateTest("/mainscreen");
  };

  async function userSignInVarification() {
    console.log(email, password);
    try {
      const singin_details = await api.post("userregistration", {
        email: email,
        password: password,
        username: username,
      });

      // console.log("logindetails",  logindetails.data.data[0])
      console.log("logindetails", singin_details.data.message);
      console.log("logindetails", singin_details.data.data["message"]);
      toast.info(singin_details.data["message"], {
        position: toast.POSITION.TOP_LEFT,
      });
      setAction("Login");
    } catch (error) {
      console.log("error", error.response);
      console.log("error_details", error.response.data["detail"]["msg"]);
      toast.error(error.response.data["detail"]["msg"], {
        position: toast.POSITION.TOP_CENTER,
      });
    }
  }

  async function userLoginVarification() {
    console.log(email, password);
    let item = { email, password };
    try {
      const logindetails = await api.post("login", {
        email_id: email,
        password: password,
      });
      console.log("logindetails", logindetails.data.data);

      console.log("logindetails", logindetails);
      localStorage.setItem("user-info", JSON.stringify(logindetails.data.data));
      console.log("logindetails", logindetails.data.data);

      console.log("logindetails", logindetails.data);
      localStorage.setItem("user-info", JSON.stringify(logindetails.data.data));
      localStorage.setItem("token", logindetails.data.data.refresh_token);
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

  const onLoginButtonClick = () => {
    if (action === "Sign Up") {
      setAction("Login");
      return "";
    }
    userLoginVarification();
  };

  const onSiginButtonClick = () => {
    if (action === "Login") {
      setAction("Sign Up");
      return "";
    }
    userSignInVarification();
  };

  return (
    <div className="maindiv">
      <ToastContainer />

      <div className="container">
        <div className="header">
          <div className="text">{action}</div>
          <div className="underline"></div>
        </div>

        <div></div>
        <div className="inputs">
          {action === "Login" ? (
            <div></div>
          ) : (
            <div className="input">
              <img src={user_icon} alt=""></img>
              <input
                type="text"
                placeholder="Name"
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
          )}

          <div className="input">
            <img src={email_icon} alt=""></img>
            <input
              type="email"
              placeholder="Email ID"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="input">
            <img src={password_icon} alt=""></img>
            <input
              type="password"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {action === "Login" ? (
            <div></div>
          ) : (
            <div className="input">
              <img src={password_icon} alt=""></img>
              <input type="password" placeholder="Confirm Password" />
            </div>
          )}
        </div>
        {action === "Sign Up" ? (
          <div></div>
        ) : (
          <div className="forgot-password">
            Forgot Password? <span>Click Here</span>
          </div>
        )}
        <div className="submit-container">
          <div
            className={action === "Login" ? "submit gray" : "submit"}
            onClick={onSiginButtonClick}
          >
            Sign Up
          </div>
          <div
            className={action === "Sign Up" ? "submit gray" : "submit"}
            onClick={onLoginButtonClick}
          >
            Login
          </div>
        </div>
      </div>
    </div>
  );
};
