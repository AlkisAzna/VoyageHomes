import React from "react";
import ReactDOM from "react-dom";
import { BrowserRouter } from 'react-router-dom';
import "./index.css";
import reportWebVitals from "./reportWebVitals";
import Controller from "./screens/ViewController";
import { ThemeWorker } from "./common/header/ThemeContext";

ReactDOM.render(
    <React.StrictMode>
    <ThemeWorker>
    <BrowserRouter>
      <Controller />
      </BrowserRouter>,
    </ThemeWorker>
  </React.StrictMode>, document.getElementById("root"));

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
