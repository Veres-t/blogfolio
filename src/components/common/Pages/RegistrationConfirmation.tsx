import React from 'react';
import styled from 'styled-components';
import FormTemplate from './FormTemplate';
import Button from '../Button';

const RegistrationConfirmation: React.FC = () => {
  return (
    <FormTemplate title="Registration Confirmation" showBackButton={true}>
      <BoxWrapper>
        <MessageBox>
          <p>
            Please activate your account with the activation link in the email <b>example@gmail.com</b>.
          </p>
          <p>Please, check your email</p>
        </MessageBox>
        <ActionButton variant="Primary" width="100%">
          Go to home
        </ActionButton>
      </BoxWrapper>
    </FormTemplate>
  );
};

export default RegistrationConfirmation;



const BoxWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  width: 100%;
  max-width: 500px;
  margin: 40px auto 0;
  padding: 30px;
  border: 1px solid ${({ theme }) => theme.cardBorder};
`;

const MessageBox = styled.div`
  text-align: left;
  p {
    margin: 4px 0;
    font-size: 16px;
    color: ${({ theme }) => theme.text};
  }
`;

const ActionButton = styled(Button)`
  width: 100%;
`;
