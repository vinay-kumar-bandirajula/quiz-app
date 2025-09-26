import React, { useState, useEffect, useContext } from "react";
import { CourseContext } from "./CourseContext";
import rtlogo from "../../../src/Componenets/Assets/Group 41 (1).svg";
import rdtrees from "../../../src/Componenets/Assets/RANDOMTREES.svg";
import dataimg from "../../../src/Componenets/Assets/DATA & AI INNOVATIONS.svg";
import arrowImg from "../../../src/Componenets/Assets/material-symbols_arrow-back.svg";
import "./AdminModule.css";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Modal from "react-bootstrap/Modal";
import bgImg from "../../../src/Componenets/Assets/image 8.svg";
import { createModule, getLevel } from "../Services/Api";
import { useParams } from "react-router-dom";

function AdminModule() {
  // const { courseeName } = useContext(CourseContext);
  const { testId, courseName: createdCourseName } = useParams();
  const imageUrl = localStorage.getItem("imageUrl");
  //  const subModule = location.state ? location.state.subModules : "subModules";

  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const initialCourseName = searchParams.get("courseName");

  // Initialize courseName state with the saved value from local storage
  const [courseName, setCourseName] = useState(
    initialCourseName || localStorage.getItem("courseName") || ""
  );

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [cards, setCards] = useState([]);
  const [formData, setFormData] = useState({
    moduleName: "",
    levels: "",
    testTime: "",
    totalQuestions: "",
    testTotalQuestions: "",
    passingQuestions: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    // Save the formData to local storage
    localStorage.setItem(
      "formData",
      JSON.stringify({ ...formData, [name]: value })
    );
  };

  const addModuleCard = async () => {
    // Check if any of the required fields are empty
    console.log("calling method");
    if (
      !formData.moduleName ||
      !formData.levels ||
      !formData.totalQuestions ||
      !formData.testTime ||
      !formData.testTotalQuestions ||
      !formData.passingQuestions
    ) {
      // Display an error message or handle it as needed
      alert("Please fill in all required fields");
      return;
    }
    const payload = {
      test_id: testId,
      module_name: formData.moduleName,
      module_levels: "20",
      module_url: imageUrl,
      total_question: "25",
      test_total_question: "20",
      pass_question_count: "15",
      test_time_in_min: "20",
    };
    console.log(payload, "createmodule payload");
    const moduleResponse = await createModule(payload);
    if (moduleResponse.data.status_code === 200) {
      const moduleID = moduleResponse.data.module_id;
      // localStorage.setItem('moduleId',moduleID)
      const resData = await getModuleLevel(moduleID);
      console.log(resData, "levelidresponse");
      const newCard = {
        title: formData.moduleName,
        levels: formData.levels,
        testQuestions: formData.totalQuestions,
      };
      const updatedCards = [...cards, newCard];

      // Save the updated cards array to local storage
      localStorage.setItem("cards", JSON.stringify(updatedCards));

      setCards(updatedCards);

      handleClose();
      setFormData({
        moduleName: "",
        levels: "",
        testTime: "",
        totalQuestions: "",
        testTotalQuestions: "",
        passingQuestions: "",
      });
      setCourseName(formData.moduleName);
      navigate("/cards", {
        state: {
          moduleName: formData.moduleName,
          levelData: resData.data.data,
          testID: testId,
        },
      });
    }
    console.log(
      formData.moduleName,
      formData.levels,
      formData.totalQuestions,
      formData.testTime,
      formData.testTotalQuestions,
      formData.passingQuestions
    );
  };
  const getModuleLevel = async (module_id) => await getLevel(module_id);

  // Save the updated courseName to local storage whenever it changes
  useEffect(() => {
    localStorage.setItem("courseName", courseName);
    console.log("testid", testId, createdCourseName);
  }, [testId, courseName]);

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="main-navbar-2 pt-2">
          <img className="image-2" src={rtlogo} alt="" />
          <img className="rd-trees-1 pb-1" src={rdtrees} alt="" />
          <br></br>
          <img className="data-imgg" src={dataimg} alt="" />
        </div>
        <div className="py-class">
          <Link to="/mainscreen">
            <img className="arrow-img" src={arrowImg} alt="" />
          </Link>
          <p className="py-header pt-0">{createdCourseName}</p>

          <div className="button-1">
            <Button id="addCourse-1" variant="primary" onClick={handleShow}>
              Add Module
            </Button>

            <Modal
              show={show}
              onHide={handleClose}
              className="d-flex justify-content-center mClass-2"
            >
              <Modal.Body className="mb-body-1 pt-5">
                <Form className="form-class">
                  <div className="mb-3">
                    <label htmlFor="moduleName" className="form-label">
                      Module Name
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="moduleName"
                      name="moduleName"
                      value={formData.moduleName}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="row">
                    <div className="col">
                      <label htmlFor="levels" className="form-label">
                        Levels
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        id="levels"
                        name="levels"
                        value={formData.levels}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="col">
                      <label htmlFor="testTime" className="form-label">
                        Test Time in Mins
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        id="testTime"
                        name="testTime"
                        value={formData.testTime}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                  <div className="row">
                    <div className="col">
                      <label
                        htmlFor="totalQuestions"
                        className="form-label pt-3"
                      >
                        Total Questions
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        id="totalQuestions"
                        name="totalQuestions"
                        value={formData.totalQuestions}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="col">
                      <label
                        htmlFor="testTotalQuestions"
                        className="form-label pt-3"
                      >
                        Test Total Questions
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        id="testTotalQuestions"
                        name="testTotalQuestions"
                        value={formData.testTotalQuestions}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                  <div className="row">
                    <div className="col">
                      <label
                        htmlFor="passingQuestions"
                        className="form-label pt-3"
                      >
                        Passing Questions count
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        id="passingQuestions"
                        name="passingQuestions"
                        value={formData.passingQuestions}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                </Form>
              </Modal.Body>
              <div className="nxtbtn-1 pt-4 pb-5">
                <button
                  className="next-button-2"
                  onClick={() => addModuleCard()}
                >
                  Done
                </button>
              </div>
            </Modal>
          </div>
          <br></br>
          <div className="addCourse-img pt-4">
            <img src={bgImg} alt="" />
            <p className="adding-modules">
              Click on Add Module to create modules
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminModule;
