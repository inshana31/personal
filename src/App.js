import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import Navbar from "./components/Navbar";
import AppRouter from "./components/Router";
import "./App.css";

export default function App() {
  return (
    <Router>
      <Navbar />
      <AppRouter />
    </Router>
  );
}
