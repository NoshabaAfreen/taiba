import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

const Home: React.FC = () => {
  return (
    <main className="flex flex-col min-h-screen">
      <Header />
      <section className="flex-grow flex items-center justify-center bg-gray-50">
        <h2 className="text-3xl font-bold text-blue-700">
          Welcome to My Next.js 15 Project 🚀
        </h2>
      </section>
      <Footer />
    </main>
  );
};

export default Home;
