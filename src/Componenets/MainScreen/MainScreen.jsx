import React, { useState, useEffect } from "react";
import axios from "axios";
import { ENDPOINT, getAuthToken, api } from "../Services/Api";
import { useNavigate } from "react-router-dom";
import "../MainScreen/MainScreen.css";
import Mainheader from "../MainHeaders";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AdminMainScreen from "./AdminMainScreen";

const getAuthToken = () => {
  const token = localStorage.getItem("token");
  return `Bearer ${token}`;
};

export const MainScreen = () => {
  const [username, setUsername] = useState("");
  const [test_types, setTestTypes] = useState([]);
  const [userid, setUserid] = useState("");
  const [userRole, setuserRole] = useState("");
  var user_id = "";

  const testmodulesscreen = useNavigate();

  useEffect(() => {
    const user_details = JSON.parse(localStorage.getItem("user-info"));
    console.log("getting userdetails", user_details);
    if (user_details) {
      console.log(user_details["id"]);
      setUserid(user_details["id"]);
      user_id = user_details["id"];
      setuserRole(user_details["role"]);
    }
  }, []);

  useEffect(() => {
    async function get_test_types() {
      try {
        const test_types = await api.get("testtypes");
        console.log("test_types001", test_types.data.data);
        console.log("test_types", test_types.data);
        setTestTypes(test_types.data.data);
      } catch (error) {
        if (error.code === "ERR_NETWORK") {
          toast.error("Something went wrong please try after sometime", {
            position: toast.POSITION.TOP_CENTER,
          });
        } else {
          console.log("error", error);
          console.log(
            "error_details",
            error.response.data["detail"]["message"]
          );
          // {if error. == 200:?
          toast.error(error.response.data["detail"]["message"], {
            position: toast.POSITION.TOP_CENTER,
          });
        }
      }
    }
    get_test_types();
  }, []);

  const navigateToTestModules = (course_details) => {
    // 👇️ navigate to /testlevel
    testmodulesscreen("/testmodules/" + course_details.id, {
      state: course_details,
    });
  };

  console.log("new_test", test_types);

  return (
    <div>
      {userRole && userRole === "admin" ? (
        <AdminMainScreen testTypes={test_types} />
      ) : (
        <div>
          <Mainheader />
          <ToastContainer />
          <div className="maintechstack">
            <h3>Welcome to Random Trees Examination Center</h3>

            <h1>Center of Excellence powered by Random Trees</h1>

            <div className="techstack">
              {test_types.map((items) => (
                <div
                  className="eachtechstack"
                  onClick={() => navigateToTestModules(items)}
                >
                  <img className="pb-3" src={items.test_url} alt=""></img>
                  <p>{items.test_name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
