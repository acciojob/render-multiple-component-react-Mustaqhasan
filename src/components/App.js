import React, {Component, useState} from "react";
import '../styles/App.css';

const App = (props) => {
  return (
    <div className="ns-wrapper" id="main">
      <h1 data-ns-test="project-name">{props.name}</h1>
      <h6 data-ns-test="project-description">{props.desc}</h6>
    </div>
  )
}


export default App;
