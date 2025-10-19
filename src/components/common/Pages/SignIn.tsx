// src/components/common/Pages/SignIn.tsx
import React, { useState } from "react";
import FormTemplate from "./FormTemplate";
import { Input } from "../Input";
import Button from "../Button";
import { StyledLink } from "./SignUp";
import styled from "styled-components";

const SignIn: React.FC = () => {
  const [userEmail, setUserEmail] = useState("");
  const [userPassword, setUserPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ userEmail, userPassword });
    // Здесь может быть логика авторизации
  };

  return (
    <FormTemplate title="Sign In" showBackButton>
      <form onSubmit={handleLogin}>
        <FormFields>
          <Input
            label="Email"
            type="email"
            placeholder="Your email"
            value={userEmail}
            onChange={setUserEmail}
          />

          <Input
            label="Password"
            type="password"
            placeholder="Your password"
            value={userPassword}
            onChange={setUserPassword}
          />

          <PasswordResetLink>
            <a href="/">Forgot password?</a>
          </PasswordResetLink>

          <Button variant="Primary" type="submit" width="340px">
            Sign In
          </Button>

          <SignupPrompt>
            Don’t have an account? <a href="/signup">Sign Up</a>
          </SignupPrompt>
        </FormFields>
      </form>
    </FormTemplate>
  );
};

export default SignIn;

// --- styled components ---
const FormFields = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
  align-items: center;
  border: 1px solid #ccc;      
  padding: 24px;                 
  width: 380px;                  
  margin: 20px auto;             
`;

const PasswordResetLink = styled(StyledLink)`
  margin: 0 0 5px;
  padding: 0;
  display: flex;
  justify-content: left;
  width: 340px;

  a {
    color: black;
  }
`;

const SignupPrompt = styled(StyledLink)`
margin: 6px;
padding: 0;
display: flex;
flex-direction: row;
  align-items: center;
  gap: 4px;
  justify-content: center;
`;