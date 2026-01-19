import React from "react";

import { Route, Router, Routes } from "react-router";


import Generator from "./Generator";








function App() {
  return (
    <div className="bg-red-50">


      {/* <Header /> */}
      <Routes>
        
        
        <Route path="/" element={<Generator />} />


      </Routes>

      {/* <Footer /> */}
    </div>
  );
}

export default App;
