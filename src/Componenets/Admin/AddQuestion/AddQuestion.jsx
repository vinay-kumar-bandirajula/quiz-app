import React from "react";
import axios from "axios";
import Mainheader from "../../MainHeaders";
import "../AddQuestion/AddQuestion.css";

import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function AddQuestion() {
  const [currentQuestionNo, setcurrentQuestionNo] = useState(0);
  const [clickedOption, setClickedOption] = useState(0);
  const [quiestionsload, setQuiestionsload] = useState([]);
  const [email, setEmail] = useState("");

  return (
    <div>
      <Mainheader />

      <div className="testa">
        {Array.from({ length: 25 }, (_, index) => index + 1).map((items) => (
          <button id="questions" value={items}>
            {items}
          </button>
        ))}

        <div className="answersa">
          <h3>Q{currentQuestionNo + 1}/: </h3>

          <textarea
            id="question_input"
            type="email"
            placeholder="Enter Question"
            onChange={(e) => setEmail(e.target.value)}
          />

          {[1, 2, 3, 4].map((questionoption, i) => {
            return (
              <input
                id="answer_input"
                type="text"
                placeholder="Answers"
                onChange={(e) => setEmail(e.target.value)}
              />
            );
          })}
        </div>
        <button id="nextbtn">Save Question</button>
        <br></br>
      </div>
    </div>
  );
}
