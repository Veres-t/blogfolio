// src/components/common/Pages/SignUp.tsx
import React, { useState } from "react";
import FormTemplate from "./FormTemplate";
import { Input } from "../Input";
import Button from "../Button";
import styled from "styled-components";

const SignUp: React.FC = () => {
  const [fullName, setFullName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userPassword, setUserPassword] = useState("");
  const [userConfirmPassword, setUserConfirmPassword] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName || !userEmail || !userPassword || !userConfirmPassword) {
      setFormError("Please fill in all fields");
      return;
    }

    if (userPassword !== userConfirmPassword) {
      setFormError("Passwords do not match");
      return;
    }

    setFormError(null);
    console.log("Form submitted:", { fullName, userEmail, userPassword });
    // Здесь можно добавить API вызов для регистрации
  };

  return (
    <FormTemplate title="Sign Up" showBackButton>
      <form onSubmit={handleRegister}>
        <FormFields>
          <Input label="Name" type="text" placeholder="Your name" value={fullName} onChange={setFullName} />
          <Input label="Email" type="email" placeholder="Your email" value={userEmail} onChange={setUserEmail} />
          <Input label="Password" type="password" placeholder="Your password" value={userPassword} onChange={setUserPassword} />
          <Input label="Confirm password" type="password" placeholder="Confirm password" value={userConfirmPassword} onChange={setUserConfirmPassword} />

          {formError && <ErrorText>{formError}</ErrorText>}

          <Button variant="Primary" type="submit" width="340px">
            Sign Up
          </Button>

          <StyledLink>
            Already have an account? <a href="/signin">Sign in</a>
          </StyledLink>
        </FormFields>
      </form>
    </FormTemplate>
  );
};

export default SignUp;

// --- Styled Components ---
const FormFields = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px; /* уменьшенный промежуток между полями */
  align-items: center;
  border: 1px solid #ccc;
  padding: 24px;
  width: 380px;
  margin: 20px auto;
`;

export const StyledLink = styled.p`
  all: unset;
  margin: 6px 0 0;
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
