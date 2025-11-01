import React, { FC } from "react";
import styled from "styled-components";

interface ITitle {
  text: string;
}

export const Title: FC<ITitle> = ({ text }) => {
  return <StyledTitle>{text}</StyledTitle>;
};

export default Title;

const StyledTitle = styled.h1`
  font-size: 40px;
  font-weight: bold;
  color: ${({ theme }) => theme.text};
  display: flex;
  justify-content: left;
`;
