import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { TextField } from "@mui/material";

import axios from "axios";

import "./BuyActionWindow.css";

import GeneralContext from "./GeneralContext";

const BuyActionWindow = ({ uid }) => {
  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(0.0);
 
  const generalContext = useContext(GeneralContext);

  const handleBuyClick = () => {
      axios.post("http://localhost:8080/newOrder", {
          name:uid,
          qty: stockQuantity,
          price: stockPrice,
          mode: "BUY",
      })

      generalContext.closeBuyWindow();
  }

  const handleSellClick = () => {
    axios.post("http://localhost:8080/newOrder" ,{
        name : uid,
        qty : stockQuantity,
        price : stockPrice,
        mode : "SELL",
    })

    generalContext.closeBuyWindow();
  }

  const handleCancelClick = () => {
    generalContext.closeBuyWindow();
  };

  return (
    <div className="container" id="buy-window" draggable="true">
      <div className="regular-order">
        <div className="inputs">
          <fieldset>
            <TextField
              type="number"
              id="qty"
              label="Qty"
              variant="outlined"
              onChange={(e) => setStockQuantity(e.target.value)}
              value={stockQuantity}
            />
            {/* <legend>Qty</legend>
                        <input type="number" name="qty" id="qty" onChange={(e) => setStockQuantity(e.target.value)} /> */}
          </fieldset>
          <fieldset>
            <TextField
              type="number"
              inputProps={{ step: 0.05 }}
              id="price"
              label="Price"
              variant="outlined"
              onChange={(e) => setStockPrice(e.target.value)}
              value={stockPrice}
            />
            {/* <legend>Price</legend>
                        <input type="number" name="price" id="price" step="0.05" onChange={(e) => setStockPrice(e.target.value)} /> */}
          </fieldset>
        </div>
      </div>

      <div className="buttons">
        <span>Margin required ₹140.6</span>
        <div>
          <Link className="btn btn-blue" onClick={handleBuyClick}>
            Buy
          </Link>
          <Link className="btn btn-grey" onClick={handleCancelClick}>
            Cancel
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BuyActionWindow;
