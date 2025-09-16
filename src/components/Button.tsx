import React, { FC, useState } from 'react';
import styled from "styled-components";

interface IButton {
  type: 'Primary' | 'Secondary' | 'Secondary2';
  text: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

export const Button: React.FC<IButton> = ({ type, text, onClick }) => {
  const [isActive, setIsActive] = useState(false);

  const onButtonClick: React.MouseEventHandler<HTMLButtonElement> = (e) => {
    setIsActive(true);

    if (onClick) {
      onClick(e);
    }
  };

  return (
    <StyledButton
      $type={type}
      $isActive={isActive}
      onClick={onButtonClick}>
      {text}
    </StyledButton>
  );
};

const StyledButton = styled.button<{
  $type: 'Primary' | 'Secondary' | 'Secondary2';
  $isActive: boolean;
}>`
  font-size: 18px;
  font-weight: bold;
  display: flex;
  padding: 12px 25px;
  border: none;
  cursor: pointer;
  justify-content: left;
  margin: 20px;
  border-radius: 3px;
  transition: all 0.2s ease;

  ${({ $type, $isActive }) => {
    switch ($type) {
      case 'Primary':
        return `
          background-color: ${$isActive ? '#D9D9D9' : '#1c3aa7ff'};
          color: ${$isActive ? '#6C6C6C' : '#FFFFFF'};
          ${$isActive ? 'transform: scale(0.97);' : ''}
          &:hover {
            background-color: ${$isActive ? '#C8C8C8' : '#5E7EF4'};
          }
        `;
      case 'Secondary':
        return `
          background-color: ${$isActive ? '#D9D9D9' : '#F0F1F1'};
          color: ${$isActive ? '#6C6C6C' : '#000000'};
          ${$isActive ? 'transform: scale(0.97);' : ''}
          &:hover {
            background-color: ${$isActive ? '#C8C8C8' : '#9A9696'};
          }
        `;
      case 'Secondary2':
        return `
          background-color: transparent;
          color: ${$isActive ? '#6C6C6C' : '#eb1616ff'};
          border: none;
          ${$isActive ? 'transform: scale(0.97);' : ''}

          &:hover {
            ${$isActive ? '' : 'border: 1px solid #B9BDBD;'}
          }
        `;
    }
  }}
`;
