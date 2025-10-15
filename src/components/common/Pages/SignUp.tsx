// src/components/common/Pages/SignUp.tsx
import React, { useState } from "react";
import FormTemplate from "./FormTemplate";
import { Input } from "../Input";
import  Button  from "../Button";
import styled from "styled-components";

const SignUp: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !email || !password || !confirmPassword) {
      setError("Please fill in all fields");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setError(null);
    console.log("Form submitted:", { name, email, password });
    // Здесь можно добавить API вызов для регистрации
  };

  return (
    <FormTemplate title="Sign Up" showBackButton={true}>
      <form onSubmit={handleSubmit}>
        <InputsWrapper>
          <Input label="Name" type="text" placeholder="Your name" value={name} onChange={setName} />
          <Input label="Email" type="email" placeholder="Your email" value={email} onChange={setEmail} />
          <Input label="Password" type="password" placeholder="Your password" value={password} onChange={setPassword} />
          <Input label="Confirm password" type="password" placeholder="Confirm password" value={confirmPassword} onChange={setConfirmPassword} />

          {error && <ErrorText>{error}</ErrorText>}

          <Button variant="Primary" type="submit" width="340px">
            Sign Up
          </Button>

          <StyledLink>
            Already have an account? <a href="/signin">Sign in</a>
          </StyledLink>
        </InputsWrapper>
      </form>
    </FormTemplate>
  );
};

export default SignUp;

// --- Styled Components ---
const InputsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
  align-items: center;
`;

export const StyledLink = styled.p`
  all: unset;
  margin: 0;
  font-size: 14px;
  color: black;
  a {
    color: blue;
    text-decoration: none;
    cursor: pointer;
    font-weight: 700;
  }
`;

export const ErrorText = styled.div`
  color: red;
  font-size: 13px;
  margin: 6px 0 0;
`;
