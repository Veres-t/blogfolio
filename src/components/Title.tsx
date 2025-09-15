import React from "react";
import styled from "styled-components";

interface ITitle{
text: string;
}

const StyledTitle = styled.h1`
font-size: 24px;
font-weight: bold;
color: #000000;
display:flex;
justify-content: center;
`;

export const Title: React.FC<ITitle>=({text})=>{
return <StyledTitle>{text}</StyledTitle>
};

