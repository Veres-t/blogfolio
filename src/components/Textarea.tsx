import React, { FC, ChangeEvent } from "react";
import styled from "styled-components";

interface TextareaProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
}

export const Textarea: FC<TextareaProps> = ({ value, onChange, placeholder, rows = 4 }) => {
  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    onChange(e.target.value);
  };

  return (
    <StyledTextarea
      value={value}
      onChange={handleChange}
      placeholder={placeholder}
      rows={rows}
    />
  );
};

const StyledTextarea = styled.textarea`
  width: 100%;
  padding: 10px 12px;
  border-radius: 6px;
  border: 1px solid #d1d5db; /* тонкая серая рамка */
  font-size: 16px;
  resize: vertical;
  outline: none;
  background-color: #ffffff;

  &:focus {
    border-color: #4619f7; /* слегка синий при фокусе */
  }
`;