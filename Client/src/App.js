import React, { useState } from "react";
import { Routes, Route } from 'react-router-dom';
import Navbar from "./Navbar";
import Upload from "./Upload";
import Login from "./Login";
import RequireAuth from "./RequireAuth";
import useAuth from "./useAuth";
import "./App.css"; // For enhanced styling

function App() {
   const { authed } = useAuth();

   return (
      <div className="App">
         {authed && <Navbar />}
         <div className="mt-2">
            <Routes>
               <Route
                  path="/"
                  element={
                     <RequireAuth>
                        <Upload />
                     </RequireAuth>
                  }
               />
               <Route path="/login" element={<Login />} />
            </Routes>
         </div>
      </div>
   );
}

export default App;
