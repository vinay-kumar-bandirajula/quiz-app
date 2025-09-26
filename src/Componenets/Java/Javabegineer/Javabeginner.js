import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Card } from "react-bootstrap";
import "./Javabeginner.css";
import rtlogo from "../../../../src/Componenets/Assets/Group 41 (1).svg";
import rdtrees from "../../../../src/Componenets/Assets/RANDOMTREES.svg";
import dataimg from "../../../../src/Componenets/Assets/DATA & AI INNOVATIONS.svg";
import arrowImg from "../../../../src/Componenets/Assets/material-symbols_arrow-back.svg";
import pyimg from "../../../../src/Componenets/Assets/image 1.svg";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Modal from "react-bootstrap/Modal";

function JavaBeginner() {
  const { level } = useParams();

  const cardsArray = [
    {
      id: 1,
      title: "Level",
      number: "01",
      button: "Level-1",
    },
    {
      id: 2,
      title: "Level",
      number: "02",
      button: "Level-2",
    },
    {
      id: 3,
      title: "Level",
      number: "03",
      button: "Level-3",
    },
    {
      id: 4,
      title: "Level",
      number: "04",
      button: "Level-4",
    },
    {
      id: 5,
      title: "Level",
      number: "05",
      button: "Level-5",
    },
    {
      id: 6,
      title: "Level",
      number: "06",
      button: "Level-6",
    },
    {
      id: 7,
      title: "Level",
      number: "07",
      button: "Level-7",
    },
    {
      id: 8,
      title: "Level",
      number: "08",
      button: "Level-8",
    },
    {
      id: 9,
      title: "Level",
      number: "09",
      button: "Level-9",
    },
    {
      id: 10,
      title: "Level",
      number: "10",
      button: "Level-10",
    },
    {
      id: 11,
      title: "Level",
      number: "11",
      button: "Level-11",
    },
    {
      id: 12,
      title: "Level",
      number: "12",
      button: "Level-12",
    },
    {
      id: 13,
      title: "Level",
      number: "13",
      button: "Level-13",
    },
    {
      id: 14,
      title: "Level",
      number: "14",
      button: "Level-14",
    },
    {
      id: 15,
      title: "Level",
      number: "15",
      button: "Level-15",
    },
    {
      id: 16,
      title: "Level",
      number: "16",
      button: "Level-16",
    },
    {
      id: 17,
      title: "Level",
      number: "17",
      button: "Level-17",
    },
    {
      id: 18,
      title: "Level",
      number: "18",
      button: "Level-18",
    },
    {
      id: 19,
      title: "Level",
      number: "19",
      button: "Level-19",
    },
    {
      id: 20,
      title: "Level",
      number: "20",
      button: "Level-20",
    },
  ];
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const getCardLink = (card) => {
    return "/cards/java-beginner";
    // Use the level parameter from URL to construct the correct link
    // return `/cards/java-beginner/level-${card.number}`;
  };

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="main-navbar-2">
          <img className="image-2" src={rtlogo} alt="" />
          <img className="rd-trees-2" src={rdtrees} alt="" />
          <br></br>
          <img className="data-img-3" src={dataimg} alt="" />
        </div>
        <div className="row" id="row-2">
          <div className="py-class-3">
            <Link to="/cards">
              <img className="arrow-img" src={arrowImg} alt="" />
            </Link>
            <p className="py-header">Java Beginner</p>
            <div className="addModules-2">
              <button id="editModule-3" className="btn" onClick={handleShow}>
                Edit Module
              </button>

              <Modal
                show={show}
                onHide={handleClose}
                className="d-flex justify-content-center mClass-2"
              >
                <Modal.Body className="mb-body-1 pt-5">
                  <Form>
                    <div class="mb-3">
                      <label for="exampleFormControlInput1" class="form-label">
                        Module Name
                      </label>
                      <input
                        type="email"
                        class="form-control"
                        id="exampleFormControlInput1"
                      />
                    </div>
                    <div class="row">
                      <div class="col">
                        <label
                          for="exampleFormControlInput1"
                          class="form-label"
                        >
                          levels
                        </label>
                        <input
                          type="text"
                          class="form-control"
                          aria-label="First name"
                        />
                      </div>
                      <div class="col">
                        <label
                          for="exampleFormControlInput1"
                          class="form-label"
                        >
                          Test Time in Mins
                        </label>
                        <input
                          type="text"
                          class="form-control"
                          aria-label="Last name"
                        />
                      </div>
                    </div>
                    <div class="row">
                      <div class="col">
                        <label
                          for="exampleFormControlInput1"
                          class="form-label pt-3"
                        >
                          Total Questions
                        </label>
                        <input
                          type="text"
                          class="form-control"
                          aria-label="First name"
                        />
                      </div>
                      <div class="col">
                        <label
                          for="exampleFormControlInput1"
                          class="form-label pt-3"
                        >
                          Test Total Questions
                        </label>
                        <input
                          type="text"
                          class="form-control"
                          aria-label="Last name"
                        />
                      </div>
                    </div>
                    <div class="row">
                      <div class="col">
                        <label
                          for="exampleFormControlInput1"
                          class="form-label pt-3"
                        >
                          Passing Questions count
                        </label>
                        <input
                          type="text"
                          class="form-control"
                          placeholder="First name"
                          aria-label="First name"
                        />
                      </div>
                    </div>
                  </Form>
                </Modal.Body>
                <div className="nxtbtn-1 pt-4 pb-5">
                  <Link to={getCardLink()}>
                    <button className="next-button-3">Done</button>
                  </Link>
                </div>
              </Modal>
            </div>
          </div>
        </div>
        <div className="exam-details">
          <p>Duration: 20mins</p>
          <p>Questions:20</p>
          <p>Pass Percentage: 15</p>
        </div>
        {cardsArray.map((card) => (
          <div className="col-md-2 mx-3 mb-4" id="c-items" key={card.id}>
            <div className="card card-2">
              <div className="card-body">
                <h4 className="card-title pb-2">{card.title}</h4>
                <h4 className="card-number pb-4">{card.number}</h4>
                {/* Wrap the button in a Link component for navigation */}
                <Link to={`/cards/java-beginner/level-01`}>
                  <button className="btn btn-dark level-1">
                    {card.button}
                  </button>
                </Link>
                {/* <p className="level-1 pt-5">Level-1</p> */}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default JavaBeginner;

// {cardsArray.map((card) => (
//     <Link key={card.id} to={getCardLink(card)}>
//         <button className="next-button-2">
//         Done {/*  Level {card.number} */}
//         </button>
//     </Link>
// ))}
