// src/components/common/Pages/SignIn.tsx
import React, { useState } from "react";
import FormTemplate from "./FormTemplate";
import { Input } from "../Input";
import  Button  from "../Button";
import { StyledLink } from "./SignUp";
import styled from "styled-components";

const SignIn: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ email, password });
    // Можно добавить логику авторизации через API
  };

  return (
    <FormTemplate title="Sign In" showBackButton={true}>
      <form onSubmit={handleSubmit}>
        <InputsWrapper>
          <Input
            label="Email"
            type="email"
            placeholder="Your email"
            value={email}
            onChange={setEmail}
          />

          <Input
            label="Password"
            type="password"
            placeholder="Your password"
            value={password}
            onChange={setPassword}
          />

          <ForgotLink>
            <a href="/">Forgot password?</a>
          </ForgotLink>

          <Button variant="Primary" type="submit" width="340px">
            Sign In
          </Button>

          <ForgotLinkTwo>
            Don’t have an account? <a href="/signup">Sign Up</a>
          </ForgotLinkTwo>
        </InputsWrapper>
      </form>
    </FormTemplate>
  );
};

export default SignIn;

// --- styled components ---
const InputsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
  align-items: center;
`;

const ForgotLink = styled(StyledLink)`
  margin: 0 0 5px;
  padding: 0;
  display: flex;
  justify-content: flex-end;
  width: 340px;
`;

const ForgotLinkTwo = styled(StyledLink)`
  margin: 6px;
  padding: 0;
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 4px;
  justify-content: center;
`;