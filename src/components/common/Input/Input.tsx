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

export default Input;

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: 8px;
`;

const Label = styled.label`
  font-weight: bold;
  color: ${({ theme }) => theme.text};
`;

const ErrorText = styled.p`
  color: ${({ theme }) => theme.error};
  font-size: 12px;
  margin: -4px 0 0;
`;

const StyledInput = styled.input<{ $hasError?: boolean; disabled?: boolean }>`
  padding: 8px 12px;
  font-size: 16px;
  border-radius: 4px;
  border: 1px solid
    ${({ $hasError, theme }) => ($hasError ? theme.error : theme.inputBorder)};
  outline: none;
  width: 340px;
  background-color: ${({ disabled, theme }) =>
    disabled ? theme.disabledBackground : theme.inputBackground};
  color: ${({ disabled, theme }) =>
    disabled ? theme.disabledText : theme.text};
  box-sizing: border-box;
  cursor: ${({ disabled }) => (disabled ? "not-allowed" : "text")};
  transition: border-color 0.2s, background-color 0.2s, color 0.2s;

  /* Hover — только если не disabled и нет ошибки */
  ${({ disabled, $hasError, theme }) =>
    !disabled &&
    !$hasError &&
    css`
      &:hover {
        border-color: ${theme.text};
      }
    `}

  /* Focus */
  &:focus {
    border-color: ${({ $hasError, theme }) =>
      $hasError ? theme.error : theme.text};
  }

  /* Active */
  &:active {
    border-color: ${({ $hasError, theme }) =>
      $hasError ? theme.error : theme.primary};
  }

  /* Error */
  ${({ $hasError, theme }) =>
    $hasError &&
    css`
      border-color: ${theme.error};
    `}
`;
