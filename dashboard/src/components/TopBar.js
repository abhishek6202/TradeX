import React from "react";

import Menu from "./Menu";
 
const TopBar = () => {
  return ( 
    <div className="topbar-container">
      <div className="indices-container">
        <div className="nifty">
          <span className="index">NIFTY 50</span>&nbsp;&nbsp;&nbsp;
          <span className="index-points">{100.2} </span>
          <p className="percent"> </p>
        </div>
        <div className="sensex">
          <span className="index">SENSEX</span>&nbsp;&nbsp;&nbsp;
          <span className="index-points">{100.2}</span>
          <p className="percent"></p>
        </div>
      </div>

      <Menu />
    </div>
  );
};

export default TopBar;