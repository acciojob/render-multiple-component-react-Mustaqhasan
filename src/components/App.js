import React, {Component, useState} from "react";
import '../styles/App.css';

const App = () => {
  return (
    <div className="ns-wrapper" id="main">
      <h1 data-ns-test="project-name">My-project</h1>
      <h2 data-ns-test="project-description">Description of my project</h2>
    </div>
  )
}


export default App;
