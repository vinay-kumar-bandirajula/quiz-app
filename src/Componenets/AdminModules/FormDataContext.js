// // Create a context to manage the form data
// import React, { createContext, useContext, useReducer } from 'react';

// const FormDataContext = createContext();

// export function FormDataProvider({ children }) {
//   const initialState = {
//     courseName: '',
//   };

//   const [formData, dispatch] = useReducer((state, action) => {
//     switch (action.type) {
//       case 'UPDATE_COURSE_NAME':
//         return { ...state, courseName: action.payload };
//       default:
//         return state;
//     }
//   }, initialState);

//   return (
//     <FormDataContext.Provider value={{ formData, dispatch }}>
//       {children}
//     </FormDataContext.Provider>
//   );
// }

// export function useFormData() {
//   return useContext(FormDataContext);
// }
