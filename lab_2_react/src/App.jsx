import { useEffect, useState } from "react";

import Header from "./components/Header";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Certificates from "./components/Certificates";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Reviews from "./components/Reviews";
import ContactForm from "./components/ContactForm";

function App() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const hour = new Date().getHours();
    const currentTheme = hour >= 7 && hour < 21 ? "light" : "dark";
    setTheme(currentTheme);

    document.body.classList.remove("light", "dark");
    document.body.classList.add(currentTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);

    document.body.classList.remove("light", "dark");
    document.body.classList.add(newTheme);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <Header />

      <button
        onClick={toggleTheme}
        className="ml-4 mt-2 px-4 py-2 bg-blue-500 text-white rounded"
      >
        Змінити тему
      </button>

      <Skills />
      <Education />
      <Certificates />
      <Experience />
      <Reviews />
      <ContactForm />
      <Footer />
    </div>
  );
}

export default App;