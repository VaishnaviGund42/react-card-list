function Card({ name, email, description, imageUrl }) {
  const cardStyle = {
    width: "260px",
    border: "1px solid #ddd",
    borderRadius: "12px",
    padding: "15px",
    margin: "15px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
    textAlign: "center",
    backgroundColor: "#ffffff",
  };

  const imageStyle = {
    width: "100%",
    height: "180px",
    objectFit: "cover",
    borderRadius: "10px",
  };

  const nameStyle = {
    margin: "10px 0 5px",
    color: "#333",
  };

  const emailStyle = {
    fontSize: "14px",
    color: "#777",
  };

  return (
    <div style={cardStyle}>
      <img src={imageUrl} alt={name} style={imageStyle} />
      <h3 style={nameStyle}>{name}</h3>
      <p style={emailStyle}>{email}</p>
      <p>{description}</p>
    </div>
  );
}

export default Card;
