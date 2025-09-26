import React from 'react'
import Mainheader from '../MainHeaders'
import '../StartTest/TestIntro.css'
import { useNavigate,useLocation } from 'react-router-dom';

export const TestIntro = () => {
  const navigateTest = useNavigate();

  const modules_data = useLocation();
  console.log("modules_data",modules_data)
  const module_test_levels = modules_data.state
  console.log("module_test_levels",module_test_levels)

  const  startTest=()=>{
      navigateTest("/test" ,modules_data)
  }

  return (
    <div>
        <Mainheader/>
        <div className='startheader'>
            <h1>{modules_data.module_name} Quiz {module_test_levels.level_name}</h1>
            {/* <p>This Quiz is for beginners who are new to Python Programming. This quiz provides Multiple Choice Questions to get familiar with Python. The quiz focuses on testing your basic skills in Python functions, string, operators, functions, set, and lists.</p> */}
            <br/>
            <p>The quiz contains {module_test_levels.test_questions} Questions. Solve {module_test_levels.pass_question_count} Questions to pass the test in {module_test_levels.test_time_in_min} minutes</p>
            <h3>Please Click Below button once you are ready to start the Test</h3>
            <br/>
            <div className="starttestnow" onClick={startTest}>Take Test</div>
        </div>
    </div>

  )
}
