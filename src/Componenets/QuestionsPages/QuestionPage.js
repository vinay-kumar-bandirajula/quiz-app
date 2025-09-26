import React, { useState, useEffect } from "react";
import "./QuestionPage.css";
import {
  Link,
  useNavigate,
  useParams,
  useHistory,
  useLocation,
} from "react-router-dom";
import rtlogo from "../../../src/Componenets/Assets/Group 41 (1).svg";
import rdtrees from "../../../src/Componenets/Assets/RANDOMTREES.svg";
import dataimg from "../../../src/Componenets/Assets/DATA & AI INNOVATIONS.svg";
import arrowImg from "../../../src/Componenets/Assets/material-symbols_arrow-back.svg";
import pyimg from "../../../src/Componenets/Assets/image 1.svg";
import deleteImg from "../../../src/Componenets/Assets/delete-img.svg";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Modal from "react-bootstrap/Modal";
import { createQuestions, getLevel, getQuestionsData } from "../Services/Api";
import HeaderTop from "../HeaderTop/HeaderTop";

function QuestionsPage() {
  const { moduleName, level } = useParams();
  const [questionList, setquestionList] = useState([]);

  const location = useLocation();
  const levelData = location.state ? location.state.levelData : "Levels";

  // Use `module` and `level` to set the page title
  document.title = `${moduleName}: ${level}`;

  useEffect(() => {
    questionData();
  }, []);

  const navigate = useNavigate();
  const goBack = () => {
    // Use history to navigate back to the previous page containing level cards
    navigate(-1);
  };

  const deleteQuestion = (index) => {
    const updatedQuestions = [...questions];
    updatedQuestions.splice(index, 1);
    setQuestions(updatedQuestions);
    localStorage.setItem("questions", JSON.stringify(updatedQuestions));
  };

  const notify = () => {
    toast.success("Module updated successfully!");
    // // Use a setTimeout to navigate after the toast message is displayed.
    // setTimeout(() => {
    //     // Navigate to the main page
    //     navigate('/');
    // }, 4000); // Adjust the delay as needed
  };

  const [show, setShow] = useState(false);
  const [cards, setCards] = useState([]);
  const [formData, setFormData] = useState({
    moduleName: "",
    levels: "",
    testTime: "",
    totalQuestions: "",
    testTotalQuestions: "",
    passingQuestions: "",
  });

  const [questions, setQuestions] = useState([]);
  const [newQuestion, setNewQuestion] = useState("");
  const [correctAnswer, setCorrectAnswer] = useState("");
  const [newOptions, setNewOptions] = useState(["", "", "", ""]);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const addQuestion = async () => {
    setShow(false);

    const optionsData = newOptions.map((el, index) => {
      return {
        option: el,
        key: index + 1,
      };
    });
    console.log("optionsData", optionsData);

    const payload = {
      module_id: levelData.module_id,
      level_id: levelData.id,
      level_no: levelData.level_no.toString(),
      question_type: "mcqa",
      question: newQuestion,
      options: optionsData,
      correct_ans: correctAnswer,
    };

    console.log("payload", payload);

    try {
      await createQuestions(payload);
      questionData();
      setFormData({
        moduleName: "",
        levels: "",
        testTime: "",
        totalQuestions: "",
        testTotalQuestions: "",
        passingQuestions: "",
      });
      setNewOptions(["", "", "", ""]);
      setCorrectAnswer("");
      setNewQuestion("");
    } catch {}
  };

  const questionData = async () => {
    const moduleLevels = await getQuestionsData(levelData);
    if (moduleLevels.data.data) {
      setquestionList(moduleLevels.data.data);
    }
  };

  useEffect(() => {
    const storedQuestions = localStorage.getItem("questions");
    if (storedQuestions) {
      setQuestions(JSON.parse(storedQuestions));
    }
  }, []);

  return (
    <>
      <HeaderTop />
      <div className="container-fluid">
        <div className="row">
          <div className="row" id="row-2">
            <div className="py-class3">
              <img
                className="arrow-img"
                src={arrowImg}
                alt="Go Back"
                onClick={goBack}
              />
              <p className="py-header pt-3">{`${moduleName}: ${level}`}</p>
              <div className="addModules-2">
                <Button id="addQuestion-4" onClick={handleShow}>
                  Add Question
                </Button>
                <Modal show={show} onHide={handleClose}>
                  <Modal.Header closeButton>
                    <Modal.Title>Add Question</Modal.Title>
                  </Modal.Header>
                  <Modal.Body>
                    <Form>
                      <Form.Group controlId="questionText">
                        <Form.Label>Question Text</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="Enter question text"
                          value={newQuestion}
                          onChange={(e) => setNewQuestion(e.target.value)}
                        />
                      </Form.Group>
                      {newOptions.map((option, index) => (
                        <Form.Group
                          key={index}
                          controlId={`option${index + 1}`}
                        >
                          <Form.Label>
                            Option {String.fromCharCode(65 + index)}
                          </Form.Label>
                          <Form.Control
                            type="text"
                            placeholder={`Enter Option ${String.fromCharCode(
                              65 + index
                            )}`}
                            value={option}
                            onChange={(e) => {
                              const updatedOptions = [...newOptions];
                              updatedOptions[index] = e.target.value;
                              setNewOptions(updatedOptions);
                            }}
                          />
                        </Form.Group>
                      ))}
                      <Form.Group controlId="coorectAnswerText">
                        <Form.Label>Correct Answer</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="Enter correct answer in numerical form"
                          value={correctAnswer}
                          onChange={(e) => setCorrectAnswer(e.target.value)}
                        />
                      </Form.Group>
                    </Form>
                  </Modal.Body>
                  <Modal.Footer>
                    <div className="create pt-4 pb-5">
                      <button className="next-button-4" onClick={addQuestion}>
                        Create
                      </button>
                    </div>
                  </Modal.Footer>
                </Modal>
                <Button id="addCourse-4" onClick={notify}>
                  Update
                </Button>
              </div>
            </div>
          </div>
          <div className="container">
            {questionList.map((el, index) => (
              <div className="card-5" key={index}>
                <div className="card-header">
                  {(index + 1).toString()}. &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{" "}
                  {el.question}
                </div>
                <div className="options-container">
                  <div className="option-row">
                    {el.options.map((option, optionIndex) => (
                      <div
                        key={optionIndex}
                        className={`option ${
                          optionIndex < 2 ? "custom-width" : ""
                        }`}
                      >
                        <label
                          htmlFor={`option-${optionIndex}`}
                          className="option-text"
                        >
                          {String.fromCharCode(65 + optionIndex)}:{" "}
                          {option.option}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="card-header">
                  {`Correct Answer: ${el.correct_ans}`}
                </div>
              </div>
            ))}
          </div>
          <ToastContainer />
        </div>
      </div>
    </>
  );
}

export default QuestionsPage;

{
  /* <Button id='deleteQuestion-4' onClick={deleteQuestion}>
    Delete Question
</Button> */
}
