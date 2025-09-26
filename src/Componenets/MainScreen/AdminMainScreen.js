import React, { useState, useContext, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link, useNavigate } from "react-router-dom";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Modal from "react-bootstrap/Modal";
import "./AdminMainScreen.css";
import rtlogo from "../../../src/Componenets/Assets/Group 41 (1).svg";
import rdtrees from "../../../src/Componenets/Assets/RANDOMTREES.svg";
import dataimg from "../../../src/Componenets/Assets/DATA & AI INNOVATIONS.svg";
import pyimg from "../../../src/Componenets/Assets/image 1.svg";
import awsimg from "../../../src/Componenets/Assets/image 5.svg";
import snowimg from "../../../src/Componenets/Assets/image 6.svg";
import gcpimg from "../../../src/Componenets/Assets/image 7.svg";
import CourseContext from "../AdminModules/CourseContext";
import { createPost } from "../Services/Api";
import HeaderTop from "../HeaderTop/HeaderTop";

export default function AdminMainScreen({ testTypes }) {
  const { courseName, setCourseName } = useState(CourseContext);
  const [show, setShow] = useState(false);
  const [formData, setFormData] = useState({
    courseName: "", // Initialize the courseName
    imageUrl: "",
  });
  const navigate = useNavigate();

  useEffect(() => {
    console.log(testTypes, "inadminscreen");
  }, []);

  const handleNext = (e) => {
    if (!formData.courseName || !formData.imageUrl) {
      return alert("Please provide a course name and image url");
    }

    e.preventDefault();
    const payload = {
      test_name: formData.courseName,
      test_url: formData.imageUrl,
    };

    createPost(payload).then((response) => {
      console.log("create post done", response);
      if (response.data.status === "Created") {
        const testId = response.data.test_id;
        const imageUrl = formData.imageUrl;

        localStorage.setItem("imageUrl", imageUrl);
        handleClose();
        setFormData({ courseName: "", imageUrl: "" });
        console.log(formData.courseName, "name");
        localStorage.setItem("cards", JSON.stringify([]));
        // navigate(`/adminModule/${testId}/${encodeURIComponent(formData.courseName)}`);
        navigate("/cards", {
          state: {
            moduleName: formData.courseName,
            testID: testId,
            subModules: [],
          },
        });
      }
      // navigate("/home")
      // if (!formData.courseName) {
      //   alert("Please provide a course name");
      // } else {
      //   handleClose();
      //   setFormData({ courseName: "" });
      // }
    });
  };

  // const cardData = [
  //   {
  //     title: 'Python',
  //     imgSrc: pyimg,
  //   },
  //   {
  //     title: 'AWS',
  //     content: 'This is the content of Card 2',
  //     imgSrc: awsimg,
  //   },
  //   {
  //     title: 'Snowflake',
  //     content: 'This is the content of Card 3',
  //     imgSrc: snowimg,
  //   },
  //   {
  //     title: 'GCP',
  //     content: 'This is the content of Card 4',
  //     imgSrc: gcpimg
  //   },
  // ];
  const cardData = testTypes.map((course) => ({
    id: course.id,
    title: course.test_name,
    imgSrc: course.test_url,
    subModules: course.test_sub_modules,
    // description: 'Course description goes here',
  }));

  const handleCourseDetails = (card) => {
    console.log(card, "card details");
    const { id, title, subModules } = card;
    localStorage.setItem("cards", JSON.stringify(subModules));
    // navigate(`/card/${id}/${encodeURIComponent(title)}`,{ state: { subModules:subModules} });
    navigate("/cards", {
      state: { moduleName: title, testID: id, subModules: subModules },
    });
  };

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const shouldNavigate = !!formData.courseName; // Check if a course name is provided

  return (
    <>
      <HeaderTop />
      <div style={{ textAlign: "left" }} className="container-fluid">
        <div className="row">
          {/* <div className='main-navbar'>
          <img className='image-1' src={rtlogo} alt='' />
          <img className='rd-trees' src={rdtrees} alt=''/>
          <br></br>
          <img className='data-img' src={dataimg} alt=''/>
        </div> */}
          <div className="wlcm-admin">
            <p>
              Welcome <span className="span-admin">Admin,</span>
            </p>
          </div>
          <div className="course-class">
            <p className="h-course">All courses</p>
            <div className="button">
              <button
                id="addCourse"
                className="add-course"
                onClick={handleShow}
              >
                Add Course
              </button>

              <Modal
                show={show}
                onHide={handleClose}
                className="d-flex justify-content-center mClass"
              >
                <Modal.Body className="mbClass pt-5">
                  <Form className="form-class">
                    <Form.Group
                      className="mb-3"
                      controlId="exampleForm.ControlInput1"
                    >
                      <Form.Label className="c-name pt-4 mx-3">
                        Course Name
                      </Form.Label>
                      <Form.Control
                        type="text"
                        className="course-block"
                        value={formData.courseName} // Bind the input value to the state
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            courseName: e.target.value,
                          })
                        }
                        // autoFocus
                      />
                    </Form.Group>
                    <Form.Group className="mb-3">
                      <Form.Label className="url-frm pt-3 mx-3">URL</Form.Label>
                      <Form.Control
                        type="text"
                        className="url-txt"
                        onChange={(e) =>
                          setFormData({ ...formData, imageUrl: e.target.value })
                        }
                        placeholder=" Upload Image"
                      />
                    </Form.Group>
                  </Form>
                  <div className="nt-class">
                    {shouldNavigate ? (
                      <button className="add-course" onClick={handleNext}>
                        Next
                      </button>
                    ) : (
                      <button className="add-course" disabled>
                        Next
                      </button>
                    )}
                  </div>
                </Modal.Body>
              </Modal>
            </div>
          </div>
        </div>

        <div className="row mx-5 py-5">
          {cardData.map((card) => (
            <div key={card.id} className="col-md-3 crd-items">
              <div className="card">
                <div className="card-body eachtechstackAdmin">
                  <img
                    src={card.imgSrc}
                    className="c-img pb-4"
                    alt={card.title}
                  />
                  <h5 className="card-title">{card.title}</h5>
                  {/* <p className="card-text">{card.description}</p> */}
                  <button
                    className="button-course"
                    onClick={() => handleCourseDetails(card)}
                  >
                    Course details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
