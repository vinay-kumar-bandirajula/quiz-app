import React, { useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { Card } from "react-bootstrap";
// import './JavaIntermediate.css';
import rtlogo from "../../../src/Componenets/Assets/Group 41 (1).svg";
import rdtrees from "../../../src/Componenets/Assets/RANDOMTREES.svg";
import dataimg from "../../../src/Componenets/Assets/DATA & AI INNOVATIONS.svg";
import arrowImg from "../../../src/Componenets/Assets/material-symbols_arrow-back.svg";
// import pyimg from '../../../../src/Componenets/Assets/image 1.svg';
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Modal from "react-bootstrap/Modal";
import HeaderTop from "../HeaderTop/HeaderTop";
// import './CardsGrid.css';

function CardsGrid() {
  const { moduleName, level } = useParams();

  const location = useLocation();
  const cardData = location.state ? location.state.levelData : "Levels";
  const testCards = Array.from({ length: 20 }, (_, i) => `Card ${i + 1}`);

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  // const getCardLink = (card) => {
  //     return `/cards/${moduleName}/${level}/${card.number}`;
  // };

  return (
    <>
      <HeaderTop />
      <div className="container-fluid">
        <div className="row">
          <div className="row" id="row-2">
            <div className="py-class-3">
              <Link to="/cards">
                <img className="arrow-img" src={arrowImg} alt="" />
              </Link>
              <p className="py-header">{moduleName}</p>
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
                        <label
                          for="exampleFormControlInput1"
                          class="form-label"
                        >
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
                    {/* <Link to={getCardLink(cardData[0])}> */}
                    <button className="next-button-3">Done</button>
                    {/* </Link> */}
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
          {cardData.map((card) => (
            <div className="col-md-2 mx-3 mb-4" id="c-items" key={card.id}>
              <div className="card card-2">
                <div className="card-body">
                  <h4 className="card-title pb-2">{card.level_name}</h4>
                  <h4 className="card-number pb-4">{card.level_no}</h4>
                  {/* Wrap the button in a Link component for navigation */}
                  <Link
                    to={`/cards/${moduleName}/${card.level_name}`}
                    state={{ levelData: card }}
                  >
                    <button className="btn btn-dark level-1">
                      {card.level_name}
                    </button>
                  </Link>
                  {/* <p className="level-1 pt-5">Level-1</p> */}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default CardsGrid;
