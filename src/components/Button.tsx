import React from "react";
import styled from "styled-components";

interface IButton{
content: string;
active: boolean;
onClick: ()=> void;
}

const StyledButton = styled.button<{ active: boolean }>`
  margin:20px;
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  font-size: 16px;
  font-weight: bold;
  cursor: ${({ active }) => (active ? "pointer" : "not-allowed")};
  background-color: ${({ active }) => (active ?  "#0056b3": "#ccc")};
  color: ${({ active }) => (active ? "#fff" : "#131212ff")};

  &:hover {
    background-color: ${({ active }) => (active ? "#007bff" : "#ccc")};
  }

  &:active {
    background-color: ${({ active }) => (active ? "#007bff" : "#ccc")};
  }

  &:disabled {
    opacity: 0.6;
  }
`;

export const Button: React.FC<IButton> = ({ content, active, onClick }) => {

const ButtonClick = (): void =>{
    if(active) {
       onClick();
    }
}

return (
  <StyledButton active={active} onClick={ButtonClick} disabled={!active}>
    {content}
  </StyledButton>
);
};