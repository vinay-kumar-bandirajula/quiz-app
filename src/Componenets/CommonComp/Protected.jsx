import React, { useState, useEffect } from "react";
import { JSON, useNavigate } from "react-router-dom";

export default function Protected(props) {
  console.log("Inside the protected", props);
  console.log(localStorage);

  let Cmp = props.Cmp;
  // let Var = var1
  const navigate = useNavigate();
  useEffect(() => {
    if (!localStorage.getItem("user-info")) {
      navigate("/userlogin");
    }
  }, []);

  return (
    <div>
      <Cmp props />
    </div>
  );
}
