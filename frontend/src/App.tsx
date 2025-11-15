// import React from 'react'
import { Routes, Route } from "react-router-dom";
import CrudPage from "./Pages/CrudPage";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/crud" element={<CrudPage />} />
      </Routes>
    </>
  );
};

export default App;
