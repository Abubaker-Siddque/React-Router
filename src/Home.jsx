import React from "react";
import Header from "./components/header/Header";

function Home() {
  return (
    <>
      <Header />  

      <div>
        <h1>Welcome Home</h1>
        <p>You are logged in now.</p>
      </div>
    </>
  );
}

export default Home;
