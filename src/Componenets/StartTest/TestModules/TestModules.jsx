import React, { useState, useEffect } from "react";
import {
  useNavigate,
  useLocation,
  useSearchParams,
  useParams,
} from "react-router-dom";

import "..//TestModules/TestModules.css";

import Mainheader from "../../MainHeaders";

export const TestModules = (props) => {
  const params = useParams();

  console.log("props", params);

  const statel = useLocation();
  console.log("state", statel);
  const { state } = statel;
  console.log("state2", typeof state);
  var { test_sub_modules } = statel;
  console.log("state2", test_sub_modules);

  console.log("props----->", new URLSearchParams(window.location.search));
  var test_types = state.test_sub_modules;

  const testlevelsscreen = useNavigate();

  const navigateToTestLevels = (module_details) => {
    // 👇️ navigate to /testlevel
    testlevelsscreen("/testlevel", { state: module_details });
  };

  return (
    <div>
      <Mainheader />
      <div className="maintechstack">
        <h1>{state.test_name} Test Modules</h1>

        <div className="techstack">
          {test_types.map((module) => (
            <div className="eachmoduletechstack">
              <div className="left">
                <img
                  style={{ objectFit: "fill" }}
                  src={module.module_url}
                  alt=""
                ></img>
              </div>
              <div className="right">
                <h2>{module.module_name}</h2>
                {/* <div className='moduleunderline'></div> */}
                <p>Module Levels {module.module_levels}</p>
                <p>Module Status {module.module_status}</p>
                <p>Current Level {module.current_level_no}</p>

                {/* <p>Current Levels {module.module_current_level}</p>
          <p>Status  {module.module_status} </p> */}

                <div
                  className="starttest"
                  onClick={() => navigateToTestLevels(module)}
                >
                  View Levels
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
