import React, { Component, useState } from "react";
import "../styles/App.css";

const App = (props) => {
  return (
    <div id="main">
      {
        props.arr.map((item,i)=>{
          return (

          
          <div key={i} className="ns-wrapper">
            <h1 data-ns-test="project-name">{item.name}</h1>
            <h6 data-ns-test="project-description">{item.desc}</h6>
          </div>
          )
        })
      }
      
    </div>
  );
};

export default App;
