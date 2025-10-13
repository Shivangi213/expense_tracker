

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Entry from "./components/Entry";
import Home from './components/Home';
import RegisterForm from "./components/RegisterForm"


function App() {
  return (
    <div>
      <Entry/>
      <RegisterForm/>
    </div>
  );
}











export default App;
