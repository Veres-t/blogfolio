import React, { useState } from "react";
import { Title } from "./components/Title";
import { User } from "./components/User";
import { Button } from "./components/Button";
import { HamburgerMenu } from "./components/HamburgerMenu";
import "./App.css"; // пустой

function App() {
  const [menuOpen, setMenuOpen] = useState(false); // состояние меню

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  return (
    <div>
      <Title text={'Sign In'} />
      <User username={'Tatiana Veres'} />
      <Button
        content="Secondary 2"
        active={true}
        onClick={() => console.log("Button clicked!")}
      />
      <Button
  content="Disabled"
  active={false}
  onClick={() => console.log("Should NOT fire!")}
/>
      <HamburgerMenu
        active={menuOpen}
        onClick={toggleMenu}
      />
    </div>
  );
}

export default App;