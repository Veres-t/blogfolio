import React, { FC, ChangeEvent } from "react";
import styled, { css } from "styled-components";

interface IInput {
  value: string;
  onChange: (value: string) => void;
  label: string;
  placeholder?: string;
  type?: "text" | "email" | "password";
  disabled?: boolean;
  error?: boolean;
  errorText?: string;
}

export const Input: FC<IInput> = ({
  value,
  onChange,
  label,
  placeholder = "Placeholder",
  type = "text",
  disabled = false,
  error = false,
  errorText = "",
}) => {
  return (
    <Wrapper>
      <Label>{label}</Label>
      <StyledInput
        type={type}
        value={value}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          onChange(e.target.value)
        }
        placeholder={placeholder}
        disabled={disabled}
        $hasError={error}
      />
      {error && errorText && <ErrorText>{errorText}</ErrorText>}
    </Wrapper>
  );
};


const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: 20px;
`;

const Label = styled.label`
  font-weight: bold;
  color: black;
`;

const ErrorText = styled.p`
  color: red;
  font-size: 12px;
  margin: -4px 0 0;
`;

const StyledInput = styled.input<{ $hasError?: boolean; disabled?: boolean }>`
  padding: 8px 12px;
  font-size: 16px;
  border-radius: 4px;
  border: 1px solid ${({ $hasError }) => ($hasError ? "#d32f2f" : "#ccc")};
  outline: none;
  width: 340px;
  background-color: ${({ disabled }) => (disabled ? "#f5f5f5" : "white")};
  color: ${({ disabled }) => (disabled ? "#999" : "#000")};
  box-sizing: border-box;
  cursor: ${({ disabled }) => (disabled ? "not-allowed" : "text")};
  transition: border-color 0.2s, background-color 0.2s, color 0.2s;

  /* Hover — только если не disabled и нет ошибки */
  ${({ disabled, $hasError }) =>
    !disabled &&
    !$hasError &&
    css`
      &:hover {
        border-color: #000;
      }
    `}

  /* Focus */
  &:focus {
    border-color: ${({ $hasError }) => ($hasError ? "#d32f2f" : "#000")};
  }

  /* Active (клик) */
  &:active {
    border-color: ${({ $hasError }) => ($hasError ? "#d32f2f" : "#666")};
  }

  /* Error */
  ${({ $hasError }) =>
    $hasError &&
    css`
      border-color: #d32f2f;
    `}
`;
