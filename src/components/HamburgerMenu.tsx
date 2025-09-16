import React from "react";
import styled from "styled-components";

interface IHamburgerMenu {
  onClick: () => void;
  active: boolean;
}

export const HamburgerMenu: React.FC<IHamburgerMenu> = ({ onClick, active }) => {
  return (
    <StyledHamburgerMenu onClick={onClick} $active={active}>
      <div />
      <div />
      <div />
    </StyledHamburgerMenu>
  );
};

const StyledHamburgerMenu = styled.button<{ $active: boolean }>`
margin-left: 20px;  
width: 35px;
height: 28px;
display: flex;
flex-direction: column;
justify-content: center;
align-items: center;
gap: 6px; /* расстояние между линиями */
padding: 0;
border: none;
background: transparent;
cursor: pointer;

div {
    height: 3px;
    width: 100%;
    background-color: #333; /* теперь видно на белом фоне */
    border-radius: 2px;
    transition: all 0.3s ease;
  }

  
  div:nth-child(1) {
    transform: ${({ $active }) =>
      $active ? "rotate(45deg) translate(5px, 5px)" : "none"};
  }

  div:nth-child(2) {
    opacity: ${({ $active }) => ($active ? 0 : 1)};
  }

  div:nth-child(3) {
    transform: ${({ $active }) =>
      $active ? "rotate(-45deg) translate(6px, -6px)" : "none"};
  }
`;
