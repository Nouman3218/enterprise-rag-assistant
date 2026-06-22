import { useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa";

export default function ThemeToggle() {

  const [dark, setDark] = useState(false);

  const toggle = () => {

    setDark(!dark);

    document.body.classList.toggle("dark");

  };

  return (

    <button
      onClick={toggle}
      style={{
        background: "transparent",
        border: "none",
        cursor: "pointer",
        fontSize: "20px"
      }}
    >

      {dark ? <FaSun /> : <FaMoon />}

    </button>

  );

}