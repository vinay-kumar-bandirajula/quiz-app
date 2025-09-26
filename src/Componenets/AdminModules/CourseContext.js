// import React, { createContext, useContext, useState } from 'react';

// export const CourseContext = createContext();

// export const useCourse = () => {
//   return useContext(CourseContext);
// };

// export const CourseProvider = ({ children }) => {
//   const [courseCards, setCourseCards] = useState([]);

//   const addCourseCard = (courseName, imgSrc) => {
//     setCourseCards([...courseCards, { courseName, imgSrc }]);
//   };

//   return (
//     <CourseContext.Provider value={{ courseCards, addCourseCard }}>
//       {children}
//     </CourseContext.Provider>
//   );
// };

// export default CourseContext;
