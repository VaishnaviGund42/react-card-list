import { useState } from "react";
import Card from "./Home";
import amithpatil from "../assets/amithpatil.png";
import rahulsharma from "../assets/rahulsharma.jpg";
import priyaverma from "../assets/priyavarma.png";
import snehajoshi from "../assets/snehajoshi.png";
import vikramsingh from "../assets/vikramsingh.png";  


function CardList() {
  const [employees] = useState([
    {
      id: 1,
      name: "Rahul Sharma",
      email: "rahul.sharma@example.com",
      description: "Frontend Developer with 3 years of experience in React.",
      imageUrl: rahulsharma,
    },
    {
      id: 2,
      name: "Priya Verma",
      email: "priya.verma@example.com",
      description: "Backend Developer specializing in Node.js and Express.",
      imageUrl: priyaverma,
    },
    {
      id: 3,
      name: "Amit Patil",
      email: "amit.patil@example.com",
      description: "UI/UX Designer passionate about clean interfaces.",
      imageUrl: amithpatil,
    },
    {
      id: 4,
      name: "Sneha Joshi",
      email: "sneha.joshi@example.com",
      description: "Full Stack Developer experienced in MERN stack.",
      imageUrl: snehajoshi,
    },
    {
      id: 5,
      name: "Vikram Singh",
      email: "vikram.singh@example.com",
      description: "DevOps Engineer managing cloud infrastructure.",
      imageUrl: vikramsingh,
    },
  ]);

  const containerStyle = {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
  };

  return (
    <div>
      <h2 style={{ textAlign: "center", marginTop: "20px" }}>
        Employee Cards
      </h2>

      <div style={containerStyle}>
        {employees.map((emp) => (
          <Card
            key={emp.id}
            name={emp.name}
            email={emp.email}
            description={emp.description}
            imageUrl={emp.imageUrl}
          />
        ))}
      </div>
    </div>
  );
}

export default CardList;
