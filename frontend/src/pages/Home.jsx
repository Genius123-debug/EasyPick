import Hero from "../components/Hero";

function Home() {
  return (
    <>
      <Hero />

      <div style={{ padding: "40px", textAlign: "center" }}>
        <h2>Welcome to EasyPick</h2>

        <p>
          Buy fresh groceries at the best prices with fast delivery.
        </p>
      </div>
    </>
  );
}

export default Home;