function Upload() {
  return (
    <div style={{ padding: "2rem", minHeight: "80vh", background: "#0d0d0d", color: "#ffffff" }}>
      <h2 style={{ fontSize: "2rem", marginBottom: "1rem" }}>Upload Artwork (UI Only)</h2>
      <input type="text" placeholder="Title" style={inputStyle} />
      <input type="text" placeholder="Description" style={inputStyle} />
      <input type="number" placeholder="Price" style={inputStyle} />
      <input type="file" style={inputStyle} />
      <button style={buttonStyle}>Submit</button>
    </div>
  );
}

const inputStyle = {
  display: "block",
  margin: "0.5rem 0",
  padding: "0.5rem",
  borderRadius: "6px",
  border: "1px solid #4a90e2",
  backgroundColor: "#2a2a2a",
  color: "#ffffff",
  outline: "none",
  transition: "0.3s"
};

const buttonStyle = {
  padding: "0.6rem 1.3rem",
  fontWeight: "bold",
  backgroundColor: "#4a90e2",
  color: "#ffffff",
  border: "2px solid #4a90e2",
  borderRadius: "8px",
  cursor: "pointer",
  boxShadow: "0 0 15px rgba(74,144,226,0.35)",
  transition: "0.3s",
  marginTop: "1rem",
  outline: "none"
};

export default Upload;