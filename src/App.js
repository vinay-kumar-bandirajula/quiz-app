import { BrowserRouter, Route, Routes } from "react-router-dom";
import logo from "./logo.svg";
import "./App.css";
import { LoginSignup } from "./Componenets/LoginSingup/LoginSignup";
import { MainScreen } from "./Componenets/MainScreen/MainScreen";
import { TestIntro } from "./Componenets/StartTest/TestIntro";
import { Test } from "./Componenets/StartTest/Test";
import PageNotFound from "./Componenets/CommonComp/PageNotFound";
import Protected from "./Componenets/CommonComp/Protected";
import TestLevel from "./Componenets/StartTest/TestLevel/TestLevel";
import { TestModules } from "./Componenets/StartTest/TestModules/TestModules";
import TestResult from "./Componenets/StartTest/TestResult/TestResult";
import AddQuestion from "./Componenets/Admin/AddQuestion/AddQuestion";
import AdminModule from "./Componenets/AdminModules/AdminModule";
import { CourseProvider } from "./Componenets/AdminModules/CourseContext";
import Cards from "./Componenets/CardsPages/Cards";
import JavaBeginner from "./Componenets/Java/Javabegineer/Javabeginner";
import Javabeglevel1 from "./Componenets/Java/Javabegineer/Javabeg-1";
import JavaIntermediate from "./Componenets/Java/JavaIntermediate/JavaIntermediate";
import JavaImdLevel1 from "./Componenets/Java/JavaIntermediate/JavaImd-1";
import JavaAdvanced from "./Componenets/Java/JavaAdvanced/JavaAdvanced";
import JavaAdvlevel1 from "./Componenets/Java/JavaAdvanced/JavaAdv-1";
import CardsGrid from "./Componenets/CardsComponent/CardsGrid";
import QuestionsPage from "./Componenets/QuestionsPages/QuestionPage";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/userlogin" element={<LoginSignup />}>
            {" "}
          </Route>
          <Route path="/mainscreen" element={<Protected Cmp={MainScreen} />}>
            {" "}
          </Route>
          <Route
            path="/adminModule/:testId/:courseName"
            element={<AdminModule />}
          />
          <Route path="/cards" element={<Cards />} />
          <Route path="/cards/:moduleName" element={<CardsGrid />} />
          <Route path="/cards/:moduleName/:level" element={<QuestionsPage />} />
          <Route
            path="/testmodules/:model_id"
            element={<Protected Cmp={TestModules} />}
          >
            {" "}
          </Route>
          <Route path="/testlevel" element={<Protected Cmp={TestLevel} />}>
            {" "}
          </Route>
          <Route path="/testintro" element={<Protected Cmp={TestIntro} />}>
            {" "}
          </Route>
          <Route path="/test" element={<Protected Cmp={Test} />}>
            {" "}
          </Route>
          <Route path="/testresult" element={<Protected Cmp={TestResult} />}>
            {" "}
          </Route>
          {/* <Route path="/cards/:moduleId" element={<Protected Cmp={Cards} />}>    </Route> */}
          #Admin Screens
          <Route path="/addquestoin" element={<Protected Cmp={AddQuestion} />}>
            {" "}
          </Route>
          <Route path="*" element={<PageNotFound />}>
            {" "}
          </Route>
          <Route path="/" element={<Protected Cmp={MainScreen} />}>
            {" "}
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
