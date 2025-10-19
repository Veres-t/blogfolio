import React from 'react';
import FormTemplate from './FormTemplate';
import Button from "../Button";
import { ContentContainer } from './Template';
import styled from 'styled-components';

const RegistrationSuccess: React.FC = () => {
  return (
    <FormTemplate title="Success" showBackButton={true}>
      <Wrapper>
        <Message>
          Email confirmed.<br />
          Your registration is now completed
        </Message>
        <Button variant="Primary" width="400px">
          Go to home
        </Button>
      </Wrapper>
    </FormTemplate>
  );
};

export default RegistrationSuccess;

const Wrapper = styled(ContentContainer)`
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: flex-start; 
  border: 1px solid #ccc;
  width: 440px;
  height: auto; 
  padding: 24px;
  box-sizing: border-box;
  margin: 40px auto;

  & > button {
margin: o auto; 
  }
`;

const Message = styled.p`
  font-size: 16px;
  color: #000;
  text-align: left;
`;
