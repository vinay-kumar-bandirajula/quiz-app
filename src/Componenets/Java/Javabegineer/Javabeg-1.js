import React, { useState, useEffect } from "react";
import "./Javabeg-1.css";
import { Link, useNavigate } from "react-router-dom";
import rtlogo from "../../../../src/Componenets/Assets/Group 41 (1).svg";
import rdtrees from "../../../../src/Componenets/Assets/RANDOMTREES.svg";
import dataimg from "../../../../src/Componenets/Assets/DATA & AI INNOVATIONS.svg";
import arrowImg from "../../../../src/Componenets/Assets/material-symbols_arrow-back.svg";
import pyimg from "../../../../src/Componenets/Assets/image 1.svg";
import deleteImg from "../../../../src/Componenets/Assets/delete-img.svg";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Modal from "react-bootstrap/Modal";

function Javabeglevel1() {
  const navigate = useNavigate();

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

  const addQuestion = () => {
    if (newQuestion.trim() === "") {
      return;
    }

    const newQuestionObject = {
      questionNumber: questions.length + 1,
      question: newQuestion,
      options: newOptions.filter((option) => option.trim() !== ""),
    };

    const updatedQuestions = [...questions, newQuestionObject];
    setQuestions(updatedQuestions);

    // Store the updated questions in local storage
    localStorage.setItem("questions", JSON.stringify(updatedQuestions));

    // Clear the input fields
    setNewQuestion("");
    setNewOptions(["", "", "", ""]);

    // Close the input fields
    setShow(false);
  };

  useEffect(() => {
    const storedQuestions = localStorage.getItem("questions");
    if (storedQuestions) {
      setQuestions(JSON.parse(storedQuestions));
    }
  }, []);

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="main-navbar-2 pt-2">
          <img className="image-2 pt-2" src={rtlogo} alt="" />
          <img className="rd-trees-2 pb-2" src={rdtrees} alt="" />
          <br></br>
          <img className="data-img-3 " src={dataimg} alt="" />
        </div>
        <div className="row" id="row-2">
          <div className="py-class3">
            <Link to="/cards/java-beginner">
              <img className="arrow-img" src={arrowImg} alt="" />
            </Link>
            <p className="py-header">Java Beginner: Level-01</p>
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
                      <Form.Group key={index} controlId={`option${index + 1}`}>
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
        <div className="row" id="row-3">
          {cards.map((card, index) => (
            <div className="card-1" key={index}>
              <div className="row">
                <div className="col-sm-3" id="pyImg">
                  <img src={pyimg} className="card-img" alt="Image Alt Text" />
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="container">
          {questions.map((question, index) => (
            <div className="card-5" key={index}>
              <div className="card-header">
                {question.questionNumber}. &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{" "}
                {question.question}
              </div>
              <div className="options-container">
                <div className="option-row">
                  {question.options.map((option, optionIndex) => (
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
                        {String.fromCharCode(65 + optionIndex)}: {option}
                      </label>
                      <input
                        type="radio"
                        className={`radio ${
                          "option-" + String.fromCharCode(65 + optionIndex)
                        }`}
                        name={`question-${index}`}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        <ToastContainer />
      </div>
    </div>
  );
}

export default Javabeglevel1;
