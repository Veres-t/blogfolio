// src/components/Input.tsx
import React, { FC, ChangeEvent } from "react";
import styled from "styled-components";

interface InputProps {
  type: "text" | "email" | "password";
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
}

export const Input: FC<InputProps> = ({ type, value, onChange, placeholder, error, disabled }) => {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  return (
    <InputWrapper>
      <StyledInput
        type={type}
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        disabled={disabled}
        hasError={!!error}
      />
      {error && <ErrorText>{error}</ErrorText>}
    </InputWrapper>
  );
};

// Styled-components

const InputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
  width: 100%;
`;

interface StyledInputProps {
  hasError: boolean;
}

const StyledInput = styled.input<StyledInputProps>`
  padding: 10px 12px;
  border-radius: 6px;
  border: 2px solid ${({ hasError }) => (hasError ? "#ff4d4f" : "#ccc")};
  font-size: 16px;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
  width: 100%;

  &:focus {
    border-color: ${({ hasError }) => (hasError ? "#ff4d4f" : "#4619f7")};
    box-shadow: 0 0 0 2px rgba(70, 25, 247, 0.2);
  }

  &:disabled {
    background-color: #f5f5f5;
    cursor: not-allowed;
  }
`;

const ErrorText = styled.span`
  color: #ff4d4f;
  font-size: 14px;
`;