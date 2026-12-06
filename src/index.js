import React from "react";
import ReactDOM from "react-dom";
import App from "./components/App";

const arr=[{
  name:"project-1",
  desc:"desc-1"
},
           {
  name:"project-2",
  desc:"desc-2"
},
           {
  name:"project-3",
  desc:"desc-3"
},
          ]

ReactDOM.render(<App data={arr} />, document.getElementById("root"));
