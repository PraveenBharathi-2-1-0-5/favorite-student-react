
import { BrowserRouter, Routes, Route } from "react-router-dom";

import StudentProvider from "./context/studentContext.js";

import Navbar from "./components/navbar.js";

import StudentList from "./pages/studentList.js";

import FavouriteStudents from "./pages/favoritestudents.js";

import "./style.css";

function App() {

  return (

    <StudentProvider>

      <BrowserRouter>

        <Navbar />

        <Routes>

          <Route path="/" element={<StudentList />} />

          <Route path="/favourites" element={<FavouriteStudents />} />

        </Routes>

      </BrowserRouter>

    </StudentProvider>

  );
}

export default App;

