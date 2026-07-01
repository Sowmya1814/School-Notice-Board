import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Home  from "./components/Home";
import AddNotice from "./components/AddNotice";
import ViewNotice from "./components/ViewNotice";
import EditNotice from "./components/EditNotice";
import DeleteNotice from "./components/DeleteNotice";
import Login from "./components/Login";
import Register from "./components/Register";

function App() {
  return (
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/add" element={<AddNotice />} />
        <Route path="/view" element={<ViewNotice />} />
        <Route path="/edit/:id" element={<EditNotice />} />
        <Route path="/delete/:id" element={<DeleteNotice />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        <Route path="*" element={<Navigate to="/" />}/>
      </Routes>
  );
}

export default App;
