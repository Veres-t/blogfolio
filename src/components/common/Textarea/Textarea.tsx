import React, { FC, ChangeEvent } from "react";
import styled from "styled-components";

interface ITextarea {
  value: string;
  onTextUpdate: (newValue: string) => void;
  title: string;
  placeholder?: string;
}

export const Textarea: FC<ITextarea> = ({
  value,
  onTextUpdate,
  title,
  placeholder = "Add your text",
}) => {
  return (
    <StyledTextareaWrapper>
      <StyledLabel>{title}</StyledLabel>
      <StyledTextarea
        value={value}
        onChange={(event: ChangeEvent<HTMLTextAreaElement>) =>
          onTextUpdate(event.target.value)
        }
        placeholder={placeholder}
      />
    </StyledTextareaWrapper>
  );
};

const StyledTextareaWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin:20px;
`;

const StyledLabel = styled.label`
  font-weight: bold;
  color: black;
`;

const StyledTextarea = styled.textarea`
  width: 500px;
  min-height: 200px;
  padding: 10px;
  font-size: 14px;
  border-radius: 2px;
  color: black;
  background-color: white;
  border: 1px solid grey;
  outline: none;
  resize: none;

  &:focus {
    border-color: black; 
    border: 1px solid;
  }
`;
