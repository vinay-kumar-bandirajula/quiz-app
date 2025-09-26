import React, { useState, useEffect } from "react";
import axios from "axios";
import { ENDPOINT, getAuthToken, api } from "../../Services/Api";
import { useNavigate, useLocation } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import locked_icon from "../../Assets/padlock.png";
import Mainheader from "../../MainHeaders";
import "../TestLevel/TestLevel.css";

export default function TestLevel() {
  const [username, setUsername] = useState("");

  const modules_data = useLocation();
  const module_test_levels = modules_data.state;
  console.log("state", module_test_levels);
  console.log("statemodule_levels", module_test_levels.module_levels);
  const [modulelevels, setModuleLevels] = useState([]);
  const [userId, setUserId] = useState("");
  var user_id = "";
  const testintroscreen = useNavigate();

  useEffect(() => {
    const user_details = JSON.parse(localStorage.getItem("user-info"));
    if (user_details) {
      console.log("user_details['id']", user_details["id"]);
      setUsername(user_details["id"]);
      user_id = user_details["id"];
    }
  }, []);

  const navigateToTestInto = (eachtest, modulename) => {
    // 👇️ navigate to /contacts
    testintroscreen("/testintro", { state: eachtest, module_name: modulename });
  };

  const navigateToTestIntoDisabled = (current_level) => {
    toast.warning("Complete previous Level to enable this Level", {
      position: toast.POSITION.TOP_LEFT,
    });
  };
  const getAuthToken = () => {
    const token = localStorage.getItem("token");
    return `Bearer ${token}`;
  };

  useEffect(() => {
    async function get_module_levels() {
      try {
        console.log("user_id", userId);
        const test_types = await api.get(
          "modulelevel/" + module_test_levels.id
        );
        console.log("test_types", test_types.data.data[0]);
        console.log("test_types", test_types.data);
        // setTestTypes(test_types.data.data)
        setModuleLevels(test_types.data.data);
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
    get_module_levels();
  }, []);
  console.log("modulelevels", modulelevels);

  return (
    <div>
      <Mainheader />
      <ToastContainer />
      <h1>{module_test_levels.module_name} Test Levels</h1>
      <div className="testlevel">
        {modulelevels.map((each_test_level, index) => (
          // <div  className={test_level.is_completed ? "each_test_level":"each_test_level_disabled"}>
          <div className="each_test_level">
            <div id="left">
              <h2> {each_test_level.level_name}</h2>
              <p> {each_test_level.level_description}</p>
            </div>
            <div id="right">
              {parseInt(each_test_level.level_no) <
              module_test_levels.current_level_no ? (
                <>
                  <p>
                    {" "}
                    Time Taken: {each_test_level.result_data.time_taken_in_min}/
                    {each_test_level.test_time_in_min} min
                  </p>
                  <p>
                    {" "}
                    Questions Attempted:{" "}
                    {each_test_level.result_data.correct_ans_count}/
                    {each_test_level.pass_question_count}
                  </p>
                  <p> Status: {each_test_level.result_data.test_status}</p>
                  <button
                    id="startlevel"
                    onClick={() =>
                      navigateToTestInto(
                        each_test_level,
                        module_test_levels.module_name
                      )
                    }
                  >
                    {" "}
                    Re Test Again{each_test_level.test_name}
                  </button>
                </>
              ) : (
                <>
                  {parseInt(each_test_level.level_no) ==
                  module_test_levels.current_level_no ? (
                    <>
                      <p> Duration: {each_test_level.test_time_in_min} min</p>
                      <p> Questions: {each_test_level.test_questions}</p>
                      <p>
                        {" "}
                        PassPercentage: {
                          each_test_level.pass_question_count
                        }{" "}
                        Questions
                      </p>
                      <button
                        id="startlevel"
                        onClick={() =>
                          navigateToTestInto(
                            each_test_level,
                            module_test_levels.module_name
                          )
                        }
                      >
                        {" "}
                        Start Level{each_test_level.test_name}
                      </button>
                    </>
                  ) : (
                    <>
                      {each_test_level.result_data.len > 0 ? (
                        <>
                          <p>
                            {" "}
                            Time Taken:{" "}
                            {each_test_level.result_data.time_taken_in_min}/
                            {each_test_level.test_time_in_min} min
                          </p>
                          <p>
                            {" "}
                            Questions Attempted:{" "}
                            {each_test_level.result_data.correct_ans_count}/
                            {each_test_level.pass_question_count}
                          </p>
                          <p>
                            {" "}
                            Status: {each_test_level.result_data.test_status}
                          </p>
                          <button
                            id="startlevel"
                            onClick={() =>
                              navigateToTestInto(
                                each_test_level,
                                module_test_levels.module_name
                              )
                            }
                          >
                            {" "}
                            Start Level{each_test_level.test_name}
                          </button>
                        </>
                      ) : (
                        <>
                          <p>
                            {" "}
                            Duration: {each_test_level.test_time_in_min} min
                          </p>
                          <p> Questions: {each_test_level.test_questions}</p>
                          <p>
                            {" "}
                            PassPercentage:{" "}
                            {each_test_level.pass_question_count} Questions
                          </p>
                          <button
                            id="startleveldisabled"
                            onClick={navigateToTestIntoDisabled}
                          >
                            {" "}
                            Level Locked <img src={locked_icon}></img>
                          </button>
                        </>
                      )}
                    </>
                  )}
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
