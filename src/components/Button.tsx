import React from "react";
import styled from "styled-components";

interface IButton{
content: string;
active: boolean;
onClick: ()=> void;
}

const StyledButton = styled.button<{$active: boolean}>`
padding: 10px 20px;
border: none;
border-radius: 5px;
font-size: 16px;
font-weight: bold;
cursor: pointer;
background-color: ${({$active }) => ($active ? "#007bff" : "#ccc")};
color: ${({$active }) => ($active ? "#fff" : "#131212ff")};
${({$active }) => !$active && "cursor: not-allowed;"}

transition: background-color 0.3s ease; 
`;

export const Button: React.FC<IButton> = ({ content, active, onClick }) => {
return (
<StyledButton $active={active} onClick={active ? onClick : undefined}>
{content}
</StyledButton>
);
};