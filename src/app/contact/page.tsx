import React from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

const Contact: React.FC = () => {
  return (
    <main className="min-h-screen flex flex-col">
      <Header />
      <section className="flex-grow flex flex-col items-center justify-center space-y-4">
        <h2 className="text-2xl font-bold text-gray-700">Contact Us</h2>
        <p className="text-gray-500">Email us at: support@noshaba.dev</p>
      </section>
      <Footer />
    </main>
  );
};

export default Contact;
