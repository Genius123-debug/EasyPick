function Hero() {
  return (
    <div
      style={{
        background: "#4CAF50",
        color: "white",
        textAlign: "center",
        padding: "80px 20px",
      }}
    >
      <h1>Fresh Groceries Delivered Fast</h1>

      <p style={{ margin: "20px 0" }}>
        Shop fruits, vegetables, dairy and more.
      </p>

      <button
        style={{
          padding: "12px 25px",
          border: "none",
          borderRadius: "8px",
          fontSize: "18px",
        }}
      >
        Shop Now
      </button>
    </div>
  );
}

export default Hero;