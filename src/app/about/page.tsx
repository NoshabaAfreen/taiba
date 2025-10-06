import React from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

const About: React.FC = () => {
  return (
    <main className="min-h-screen flex flex-col">
      <Header />
      <section className="flex-grow flex items-center justify-center">
        <h2 className="text-2xl font-semibold text-gray-700">
          About Page – Learn more about us.
        </h2>
      </section>
      <Footer />
    </main>
  );
};

export default About;
