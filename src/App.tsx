import React, { useState } from 'react';
import { Title } from "./components/common/Title/Title";
import { User } from "./components/common/User/User";
import { Button } from "./components/common/Button/Button";
import { HamburgerMenu } from "./components/common/HamburgerMenu/HamburgerMenu";
import "./App.css"; // пустой
import { Textarea } from './components/common/Textarea';
import { Input } from './components/common/Input';
import { Tabs } from './components/common/Tabs/Tabs'; 
import PostList from './components/PostList/PostList'; 


function App() {
  const [menuOpen, setMenuOpen] = useState(false); 
  const [text, setText] = useState('');           
  const [name, setName] = useState('');           
  const [email, setEmail] = useState('');         
  const [password, setPassword] = useState('');   

  const [activeTab, setActiveTab] = useState("tab1"); 

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  return (
    <div>
      <Title text={'Sign In'} />
      <User username={'Tatiana Veres'} />
      <Button type="Primary" text="Primary" />
      <Button type="Secondary" text="Secondary" />
      <Button type="Secondary2" text="Secondary 2" />
      <HamburgerMenu active={menuOpen} onClick={toggleMenu} />

      <Textarea
        value={text}
        onTextUpdate={setText} 
        title="Text"           
      />

      <Input
        value={name}
        onChange={setName}
        label="Name"
        placeholder="Введите имя"
      />
      <Tabs
        tabs={[
          { label: "All", value: "tab1" },
          { label: "My favorites", value: "tab2" },
          { label: "Popular (disabled)", value: "tab3", disabled: true }
        ]}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />
      <PostList layout="default" />
    </div>
    
  );
}

export default App;
