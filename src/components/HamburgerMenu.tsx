import React from "react";
import styled from "styled-components";

interface IHamburgerMenu{
onClick:() => void; 
active: boolean; 
}


const StyledHamburgerMenu = styled.button<{$active: boolean}>`
width: 30px;
height: 24px;
display: flex;
flex-direction: column;
justify-content: space-between;
padding: 0;
border: none;
background: transparent;
cursor: pointer;

div{
height: 3px;
width: 100%;
background-color: #fff; 
border-radius: 2px;
transition: all 0.3s ease;
 &:nth-child(1) {
      transform: ${({ $active }) => ($active ? "rotate(45deg) translateY(10px)" : "rotate(0)")};
    }
    &:nth-child(2) {
      opacity: ${({ $active }) => ($active ? 0 : 1)};
    }
    &:nth-child(3) {
      transform: ${({ $active }) => ($active ? "rotate(-45deg) translateY(-10px)" : "rotate(0)")};
    }
  }
`;

export const HamburgerMenu: React.FC<IHamburgerMenu> = ({onClick, active}) =>{
return(
<StyledHamburgerMenu onClick={onClick} $active = {active}>
<div/>
<div/>
<div/>
</StyledHamburgerMenu>
);
};