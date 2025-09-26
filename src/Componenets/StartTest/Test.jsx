import React from "react";
import axios from "axios";
import { ENDPOINT, getAuthToken, api } from "../Services/Api";
import Mainheader from "../MainHeaders";
import "../StartTest/Test.css";

import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export const Test = () => {
  const [currentQuestionNo, setcurrentQuestionNo] = useState(0);
  const [clickedOption, setClickedOption] = useState(0);
  const [quiestionsload, setQuiestionsload] = useState([]);
  const [isapicalled, setIsapicalled] = useState(false);
  const [answeredsquestions, setAnsweredquestions] = useState([]);
  const [testTimetaken, setTestTimetaken] = useState(0);

  const getAuthToken = () => {
    const token = localStorage.getItem("token");
    return `Bearer ${token}`;
  };

  const local_data = useLocation();
  console.log("test_local_data", local_data);
  const test_local_data = local_data.state;
  // console.log(test_local_data.test_time_in_min)
  const [time, setTime] = useState(
    test_local_data.test_time_in_min * 60 * 1000
  );
  // const [time,setTime]=useState(1*30*1000)

  const testresultscreen = useNavigate();

  const navigateToTestResults = (result_data) => {
    // 👇️ navigate to /contacts
    result_data["level_data"] = test_local_data;
    testresultscreen("/testresult", { state: result_data });
  };

  const onClickNext = () => {
    if (currentQuestionNo < quiestionsload.length - 1) {
      setcurrentQuestionNo(currentQuestionNo + 1);
      setClickedOption(0);
    }
  };

  const onClickSubmit = () => {
    setTime(0);
    setTestTimetaken(time);
    var answered_questiondata = [];
    {
      quiestionsload.map((questionoption, i) => {
        if (questionoption["selected_ans"] >= 0) {
          answered_questiondata.push({
            question_id: questionoption["question_id"],
            ans: questionoption["selected_ans"] + 1,
          });
        } else {
          answered_questiondata.push({
            question_id: questionoption["question_id"],
            ans: questionoption["selected_ans"],
          });
        }
      });
    }
    const ansquestions = {
      module_id: test_local_data.module_id,
      level_id: test_local_data.id,
      level_no: test_local_data.level_no,
      time_taken_in_min: parseInt(
        ((test_local_data.test_time_in_min * 60 * 1000 - testTimetaken) /
          (1000 * 60)) %
          60
      ),
      pass_question: test_local_data.test_questions,
      answered_questions: answered_questiondata,
    };

    setAnsweredquestions(answered_questiondata);

    console.log("setAnsweredquestions", ansquestions);
    // navigateToTestInto()

    validate_questions(ansquestions);
  };

  const onAnswerSelection = (e, ans_position) => {
    console.log("target key", e.target.value);
    setClickedOption(ans_position);
    quiestionsload[currentQuestionNo]["selected_ans"] = parseInt(
      e.target.value - 1
    );
    console.log("quiestionsload onAnswerSelection", quiestionsload);
    e.preventDefault();
  };

  const onSelectedQuestion = (e) => {
    e.preventDefault();
    console.log("-->", e.target.value); //will give you the value continue
    setcurrentQuestionNo(e.target.value - 1);
    setClickedOption(0);
  };

  async function validate_questions(validation_body) {
    try {
      console.error("validation_body", validation_body);
      const test_result = await api.post("validate", validation_body);
      console.log("test_result", test_result.data);
      console.log("test_result", test_result.data);
      // setTestTypes(test_types.data.data)

      navigateToTestResults(test_result.data);
    } catch (error) {
      if (error.code === "ERR_NETWORK") {
        toast.error("Something went wrong please try after sometime", {
          position: toast.POSITION.TOP_CENTER,
        });
      } else {
        console.error("error", error);
     
      }
    }
  }

  useEffect(() => {
    console.log("test_types log test");
    // getData();

    // const getData=()=>{
    if (!isapicalled) {
      console.error("calling API");
      api
        .get(
          "levelquestions/" +
            test_local_data.id +
            "?level_no=" +
            test_local_data.level_no
        )

        .then((res) => {
          console.error("calling API");
          setQuiestionsload(res.data.data);
          setIsapicalled(true);
        })
        .catch((err) => console.error(err));
    }

    setTimeout(() => {
      if (time > 0) {
        setTime(time - 1000);
      } else {
        onClickSubmit();
      }
    }, 1000);

    console.log("time>>>>", time);
  }, [time]);

  const getFormattedTime = (milliseconds) => {
    let total_seconds = parseInt(Math.floor(milliseconds / 1000));
    let total_minutes = parseInt(Math.floor(total_seconds / 60));
    let total_hours = parseInt(Math.floor(total_minutes / 60));
    let days = parseInt(Math.floor(total_hours / 24));

    let seconds = parseInt(Math.floor(total_seconds % 60));
    let minutes = parseInt(Math.floor(total_minutes % 60));
    let hours = parseInt(Math.floor(total_hours % 24));
    // console.log("hours.length",hours)
    // console.log("minutes.length",String(minutes))
    // console.log("seconds.length",seconds)

    if (String(minutes).length === 1) {
      minutes = "0" + minutes;
    }
    if (String(seconds).length === 1) {
      seconds = "0" + seconds;
    }
    if (String(hours).length === 1) {
      hours = "0" + hours;
    }

    if (hours === 0 && minutes === 0 && seconds <= 5) {
      toast.error("Times UP ! Please hurry up", {
        position: toast.POSITION.TOP_CENTER,
      });
    }
    if (hours <= 0 && minutes <= 0 && seconds <= 0) {
      return `${"Time expired"}`;
    }
    return `${hours}: ${minutes}: ${seconds}`;
  };

  const renderNextButton = () => {
    console.log("renderNextButton", quiestionsload.length);
    if (currentQuestionNo + 1 === quiestionsload.length) {
      return (
        <button id="nextbtn" onClick={onClickSubmit}>
          Submit Test
        </button>
      );
    } else {
      return (
        <button id="nextbtn" onClick={onClickNext}>
          Next
        </button>
      );
    }
  };

  console.log("Questions list", quiestionsload);

  console.log("Questions list", typeof quiestionsload);

  return (
    <div>
      <Mainheader />
      <ToastContainer />

      <div className="tests">
        <div className="timer_bg">
          <span>TIME LEFT</span> <span> {getFormattedTime(time)} </span>
        </div>
        <div className="answers">
          {/* <p>Question No {currentQuestionNo+1}/{quiestions.length}</p> */}

          <h3>
            Q{currentQuestionNo + 1}/{quiestionsload?.length}:{" "}
            {quiestionsload[currentQuestionNo]?.question}{" "}
          </h3>

          {quiestionsload[currentQuestionNo]?.options?.map(
            (questionoption, i) => {
              console.log("clickedOptionoption", questionoption);
              console.log("clickedOptionoption", questionoption["option"], i);

              console.log(
                "clickedOption",
                quiestionsload[currentQuestionNo].selected_ans
              );

              if (quiestionsload[currentQuestionNo]?.selected_ans === i) {
                return (
                  <button
                    className={"ansbtnselected"}
                    onClick={(e) => onAnswerSelection(e, i + 1)}
                    value={questionoption.key}
                  >
                    {questionoption.option}
                  </button>
                );
              } else {
                return (
                  <button
                    className={
                      clickedOption === i + 1 ? "ansbtnselected" : "ansbtn"
                    }
                    onClick={(e) => onAnswerSelection(e, i + 1)}
                    value={questionoption.key}
                  >
                    {questionoption.option}
                  </button>
                );
              }
            }
          )}
        </div>
        {renderNextButton()}
        <br></br>
        {Array.from(
          { length: quiestionsload.length },
          (_, index) => index + 1
        ).map((items) => (
          <button
            id="questions"
            value={items}
            onClick={(e) => onSelectedQuestion(e)}
          >
            {items}
          </button>
        ))}
      </div>
    </div>
  );
};
