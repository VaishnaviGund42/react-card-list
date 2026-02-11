function Card({ title, description, imageUrl }) {
  const cardStyle = {
    width: "250px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "15px",
    margin: "15px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
    textAlign: "center",
    backgroundColor: "#f9f9f9",
  };

  const imageStyle = {
    width: "100%",
    height: "150px",
    objectFit: "cover",
    borderRadius: "8px",
  };

  return (
    <div style={cardStyle}>
      <img src={imageUrl} alt={title} style={imageStyle} />
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default Card;
