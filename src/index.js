import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

const root = ReactDOM.createRoot(document.getElementById("root"));

function Data(props) {
  return (
    <div className="chat-card">
      <div className="chat-left">
        <img className="avatar" src={props.img} alt={props.name} />
        <div className="chat-info">
          <h3 className="chat-name">{props.name}</h3>
          <p className="chat-msg">{props.msg}</p>
        </div>
      </div>

      <div className="chat-right">
        <small className="chat-time">{props.time}</small>
        <i className="fa-solid fa-star star-icon"></i>
      </div>
    </div>
  );
}

var arr = [
  {
    name: "Jessica Koel",
    msg: "Hey, Joel, I here to help you out please...",
    time: "11:26",
    img: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    name: "Komeial Bolger",
    msg: "I will send you all documents as soon a...",
    time: "12:26",
    img: "https://randomuser.me/api/portraits/women/68.jpg"
  },
  {
    name: "Tamaara Suiale",
    msg: "Are you going to business trip next week",
    time: "8:26",
    img: "https://randomuser.me/api/portraits/women/65.jpg"
  },
  {
    name: "Sam Neilson",
    msg: "I suggest to start new business soon",
    time: "7:16",
    img: "https://randomuser.me/api/portraits/women/32.jpg"
  },
  {
    name: "Caroline Nexon",
    msg: "We need to start new research center.",
    time: "9:26",
    img: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    name: "Patrick Koeler",
    msg: "May be yes",
    time: "3:26",
    img: "https://randomuser.me/api/portraits/men/46.jpg"
  }
];

root.render(
  <div className="container">
    <App />
    {arr.map(function (item, index) {
      return (
        <Data
          key={index}
          name={item.name}
          msg={item.msg}
          time={item.time}
          img={item.img}
        />
      );
    })}
  </div>
);