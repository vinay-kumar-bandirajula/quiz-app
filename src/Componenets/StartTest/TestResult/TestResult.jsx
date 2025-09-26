import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Mainheader from "../../MainHeaders";

import "../TestResult/TestResult.css";
export default function TestResult() {
  const levelscreen = useNavigate();
  const modules_data = useLocation();
  const results_data = modules_data.state;
  const level_data = modules_data.state.level_data;
  console.log("results_data_testresult", results_data, level_data);
  console.log("modules_data", modules_data);

  const navigate_to_levels_screen = () => {
    // 👇️ navigate to /contacts
    levelscreen("/mainscreen");
  };

  return (
    <div>
      <Mainheader />
      <div className="resultsmain">
        <h4> {level_data.level_name}</h4>
        <p>Status: {results_data.test_status}</p>
        <p> Time Taken: {results_data.time_taken_in_min} minutes</p>
        <p>
          {" "}
          Correct Questions: {results_data.correct_ans_count}/
          {results_data.total_questions_count}
        </p>
        <br />
        <button id="homescreen_btn" onClick={navigate_to_levels_screen}>
          Navigate to main screen
        </button>
      </div>
    </div>
  );
}
