// src/components/common/Pages/Success.tsx
import React from "react";
import FormTemplate from "./FormTemplate";
import  Button  from "../Button";
import styled from "styled-components";

interface SuccessProps {
  message?: string;
  onReturn?: () => void;
}

const Success: React.FC<SuccessProps> = ({
  message = "Operation completed successfully!",
  onReturn,
}) => {
  return (
    <FormTemplate title="Success" showBackButton={true}>
      <ContentWrapper>
        <Message>{message}</Message>
        <Button variant="Primary" onClick={onReturn} width="200px">
          Return
        </Button>
      </ContentWrapper>
    </FormTemplate>
  );
};

export default Success;

// --- Styled Components ---
const ContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: center;
  justify-content: center;
  margin-top: 40px;
`;

const Message = styled.p`
  font-size: 18px;
  color: green;
  text-align: center;
`;
