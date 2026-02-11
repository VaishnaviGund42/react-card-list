import { useState } from "react";
import Card from "./card";

function CardList() {
  const [employees] = useState([
    {
      id: 1,
      name: "Rahul Sharma",
      email: "rahul.sharma@example.com",
      description: "Frontend Developer with 3 years of experience in React.",
      imageUrl: "https://via.placeholder.com/260x180?text=Rahul",
    },
    {
      id: 2,
      name: "Priya Verma",
      email: "priya.verma@example.com",
      description: "Backend Developer specializing in Node.js and Express.",
      imageUrl: "https://via.placeholder.com/260x180?text=Priya",
    },
    {
      id: 3,
      name: "Amit Patil",
      email: "amit.patil@example.com",
      description: "UI/UX Designer passionate about clean interfaces.",
      imageUrl: "https://via.placeholder.com/260x180?text=Amit",
    },
    {
      id: 4,
      name: "Sneha Joshi",
      email: "sneha.joshi@example.com",
      description: "Full Stack Developer experienced in MERN stack.",
      imageUrl: "https://via.placeholder.com/260x180?text=Sneha",
    },
    {
      id: 5,
      name: "Vikram Singh",
      email: "vikram.singh@example.com",
      description: "DevOps Engineer managing cloud infrastructure.",
      imageUrl: "https://via.placeholder.com/260x180?text=Vikram",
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
