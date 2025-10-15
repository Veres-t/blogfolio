// src/components/Pages/Template.tsx
import React from 'react';
import styled from 'styled-components';
import FormTemplate from './FormTemplate';

const Template: React.FC = () => {
  return (
    <FormTemplate title="Title" showBackButton={true}>
      <ContentContainer>Template Body</ContentContainer>
    </FormTemplate>
  );
};

export default Template;

export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-evenly;
  border: 2px solid #ccc; /* Цвет рамки */
  height: 300px;
  width: 300px;
  max-width: 600px;
  margin: 20px auto 100px;
  color: #333; /* Цвет текста */
`;
