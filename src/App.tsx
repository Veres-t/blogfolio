import React, { FC, useState } from 'react';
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
      <Button type="Primary" text="Primary"></Button>
      <Button type="Secondary" text="Secondary"></Button>
      <Button type="Secondary2" text="Secondary 2"></Button>
      <HamburgerMenu
        active={menuOpen}
        onClick={toggleMenu}
      />
    </div>
  );
}

export default App;