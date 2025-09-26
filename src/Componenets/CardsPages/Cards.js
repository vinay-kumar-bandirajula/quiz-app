import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import "./Cards.css";
import rtlogo from "../../../src/Componenets/Assets/Group 41 (1).svg";
import rdtrees from "../../../src/Componenets/Assets/RANDOMTREES.svg";
import dataimg from "../../../src/Componenets/Assets/DATA & AI INNOVATIONS.svg";
import arrowImg from "../../../src/Componenets/Assets/material-symbols_arrow-back.svg";
import pyimg from "../../../src/Componenets/Assets/image 1.svg";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Modal from "react-bootstrap/Modal";
import deleteImg from "../../../src/Componenets/Assets/delete-img.svg";
import bgImg from "../../../src/Componenets/Assets/image 9 copy.svg";
import { createModule, getLevel } from "../Services/Api";
import HeaderTop from "../HeaderTop/HeaderTop";

function Cards() {
  const location = useLocation();
  const imageUrl = localStorage.getItem("imageUrl");
  console.log(imageUrl, "cardData image");
  const searchParams = new URLSearchParams(location.search);
  const initialCourseName = searchParams.get("courseName");
  // const [moduleId] = useParams()
  const [courseName, setCourseName] = useState(
    initialCourseName || localStorage.getItem("courseName") || ""
  );

  const subModule = location.state ? location.state.subModules : "subModules";
  const moduleName = location.state ? location.state.moduleName : "Modules";

  console.log(subModule, moduleName, "submodules");
  // const levelData = location.state ? location.state.levelData : "Levels";
  const test_id = location.state ? location.state.testID : "testID";
  const navigate = useNavigate();
  // const [courseName, setCourseName] = useState("");
  const [show, setShow] = useState(false);
  const [cards, setCards] = useState([]);
  const [gettingModuleID, setGettingModuleID] = [];
  const [formData, setFormData] = useState({
    moduleName: "",
    levels: "",
    testTime: "",
    totalQuestions: "",
    testTotalQuestions: "",
    passingQuestions: "",
  });

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  useEffect(() => {
    const cardData = JSON.parse(localStorage.getItem("cards"));
    setCards([...cardData]);
    console.log(cardData, "cardData");
  }, []);

  const addModuleCard = async () => {
    if (
      !formData.moduleName ||
      !formData.levels ||
      !formData.totalQuestions ||
      !formData.testTime ||
      !formData.testTotalQuestions ||
      !formData.passingQuestions
    ) {
      alert("Please fill in all required fields");
      return;
    }
    const payload = {
      test_id: test_id,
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
      const resData = await getModuleLevel(moduleID);
      console.log(resData, "levelidresponse");
      console.log(moduleResponse.data, "moduleid getting");

      const newCard = {
        module_name: formData.moduleName,
        module_levels: formData.levels,
        test_total_question: formData.totalQuestions,
        moduleId: moduleResponse.data.module_id,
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
      // navigate('/cards',{ state: { moduleName: formData.moduleName, levelData: resData.data.data  } });
    }
    console.log(
      formData.moduleName,
      formData.levels,
      formData.totalQuestions,
      formData.testTime,
      formData.testTotalQuestions,
      formData.passingQuestions,
      "hello"
    );
  };
  const getModuleLevel = async (module_id) => await getLevel(module_id);

  const onViewTesthandler = async (card) => {
    try {
      const resData = await getModuleLevel(card?.moduleId || card?.id);
      console.log(resData, "Level response");
      if (resData.data.status_code === 200) {
        console.log("comming inside");
        navigate(`/cards/${encodeURIComponent(card.module_name)}`, {
          state: {
            moduleName: formData.moduleName,
            levelData: resData.data.data,
          },
        });
      }
    } catch (error) {
      console.error("Error fetching module level:", error);
      // Handle the error as needed
    }
  };

  return (
    <>
      <HeaderTop />
      <div className="container-fluid">
        <div className="row">
          {/* <div className='main-navbar-2 pt-2'>
                    <img className='image-2 pt-2' src={rtlogo} alt="" />
                    <img className='rd-trees-2 pb-2' src={rdtrees} alt="" /><br></br>
                    <img className='data-img-3 ' src={dataimg} alt="" />
                </div> */}
          <div className="row" id="row-2">
            <div className="py-class2">
              <Link to="/">
                <img className="arrow-img" src={arrowImg} alt="" />
              </Link>
              <p className="py-header">{moduleName}</p>
              <div className="addModules-2">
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
                    <button className="next-button-2" onClick={addModuleCard}>
                      Done
                    </button>
                  </div>
                </Modal>
              </div>
            </div>
          </div>
          <div className="row" id="row-3">
            {cards &&
              cards.map((card, index) => (
                <div className="card-1" key={index}>
                  <div className="row">
                    <div className="col-sm-3" id="pyImg">
                      <img
                        src={card.module_url}
                        className="card-img"
                        alt="Image Alt Text"
                      />
                    </div>
                    <div className="col-sm-5">
                      <div className="card-body-2 pt-2">
                        <h5 className="card-text-1 pt-2">{card.module_name}</h5>
                        <p className="card-text pt-5">
                          Levels: {card.module_levels}
                        </p>
                        <p className="card-text">
                          Test questions: {card.test_total_question}
                        </p>
                      </div>
                    </div>
                    <div className="col-md-4" id="btn-edit-test">
                      {/* <Link to={`/cards/${encodeURIComponent(card.title)}`} state={ {levelData: ""} }> */}
                      <button
                        className="btn btn-dark edit-test"
                        onClick={() => onViewTesthandler(card)}
                      >
                        View Test
                      </button>
                      {/* </Link> */}
                      {/* Delete button or image */}
                      <img
                        src={deleteImg} // Add the path to your delete icon image
                        alt="Delete Card"
                        className="delete-card-icon"
                        // onClick={() => deleteCard(index)}
                      />
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Cards;
