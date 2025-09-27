import React, { useState } from "react";

import {Tooltip,Grow, useColorScheme} from "@mui/material";
import {watchlist} from "../data/data";

import {BarChartOutlined, Dataset, KeyboardArrowDown,KeyboardArrowUp, MoreHoriz} from "@mui/icons-material";
import { useContext } from "react";
import GeneralContext from "./GeneralContext";
import { DoughnoutChart } from "./DoughnoutChart";

const labels = watchlist.map((subArray) => subArray["name"]);

const WatchList = () => {
    const data = {
        labels,
        datasets: [
        {
        label: 'Price',
        data: watchlist.map((stock) => stock.price),
        backgroundColor: [
            'rgba(255, 99, 132, 0.5)',
            'rgba(54, 162, 235, 0.5)',
            'rgba(255, 206, 86, 0.5)',
            'rgba(75, 192, 192, 0.5)',
            'rgba(153, 102, 255, 0.5)',
            'rgba(255, 159, 64, 0.5)',
        ],
        borderColor: [
            'rgba(255, 99, 132, 1)',
            'rgba(54, 162, 235, 1)',
            'rgba(255, 206, 86, 1)',
            'rgba(75, 192, 192, 1)',
            'rgba(153, 102, 255, 1)',
            'rgba(255, 159, 64, 1)',
        ],
        borderWidth: 1,
        },
    ],
    }


    // export const data = {
    // labels: ['Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange'],
    // datasets: [
    //     {
    //     label: '# of Votes',
    //     data: [12, 19, 3, 5, 2, 3],
    //     backgroundColor: [
    //         'rgba(255, 99, 132, 0.2)',
    //         'rgba(54, 162, 235, 0.2)',
    //         'rgba(255, 206, 86, 0.2)',
    //         'rgba(75, 192, 192, 0.2)',
    //         'rgba(153, 102, 255, 0.2)',
    //         'rgba(255, 159, 64, 0.2)',
    //     ],
    //     borderColor: [
    //         'rgba(255, 99, 132, 1)',
    //         'rgba(54, 162, 235, 1)',
    //         'rgba(255, 206, 86, 1)',
    //         'rgba(75, 192, 192, 1)',
    //         'rgba(153, 102, 255, 1)',
    //         'rgba(255, 159, 64, 1)',
    //     ],
    //     borderWidth: 1,
    //     },
    // ],
    // };


    return (
        <div className="watchlist-container ${BuyActionWindow ? 'shrink' : '' }">
            <div className="search-container">
                <input type="text" name="search" id="search" placeholder="Search eg:infy ,bse, gold mcx"/>
                <span className="counts">{watchlist.length}/50 </span>
            </div>

            <ul className="list">
                {watchlist.map((stock,index) => {
                    return <WatchListItem stock={stock} key={index} />   
                })}
            </ul>

            <DoughnoutChart data={data} />
        </div>
    )
} 

export default WatchList;

const WatchListItem = ({stock}) => {
    const [showWatchListActions, setShoweatchListActions] = useState(false);

    const handleMouseEnter = (e) => {
        setShoweatchListActions(true);
    }

    const handleMouseExit = (e) => {
        setShoweatchListActions(false);
    }

    return(
        <li onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseExit}>
            <div className="item">
                <p className={stock.isDown ? "down" : "up"}>{stock.name}</p>
                <div className="item-info">
                    <span className="percent">{stock.percent}</span>
                    {stock.isDown ? (
                        <KeyboardArrowDown className="down" />
                    ) : (<KeyboardArrowUp className="up" />
                    )}
                    <span className="price">{stock.price}</span>
                </div>
            </div>
            {showWatchListActions && <WatchListActions uid={stock.name} />}
        </li>
    )
}

const WatchListActions = ({uid}) => {

    const generalContext = useContext(GeneralContext);

    const handleBuyClick = () => {
        generalContext.openBuyWindow(uid);
    }

    const handleSellClick = () => {
        generalContext.openBuyWindow(uid);
    }

    return(
        <span className="actions">
            <span>
                <Tooltip title="Buy (B)" placement="top" arrow TransitionComponent={Grow}>
                    <button className="buy" onClick={handleBuyClick}>Buy</button>
                </Tooltip>
                <Tooltip title="Sell (S)" placement="top" arrow TransitionComponent={Grow}>
                    <button className="sell" onClick={handleSellClick}>Sell</button>
                </Tooltip>
                <Tooltip title="Analytics (A)" placement="top" arrow TransitionComponent={Grow}>
                    <button className="action">
                        <BarChartOutlined className="icon" />
                    </button>
                </Tooltip>
                <Tooltip title="More" placement="top" arrow TransitionComponent={Grow}>
                    <button className="action">
                        <MoreHoriz className="icon" />
                    </button>
                </Tooltip>
            </span>
        </span>
    )
}