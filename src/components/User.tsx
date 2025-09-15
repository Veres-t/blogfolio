import React from "react";
import styled from "styled-components";

interface IUser{
username: string;
}

const StyledUserWrapper = styled.div`
display: flex;
align-items: center;
justify-content: center;
gap: 10px;
padding: 5px 10px;
border-radius: 5px;
background-color: #4619f7ff;
font-weight: bold;
`;

const Avatar = styled.div`
width: 32px;
height: 32px;
border-radius: 50%;
background-color: #5b70cfff; 
`;


export const User: React.FC<IUser> = ({ username }) => { 
return ( <StyledUserWrapper> 
    <Avatar />
    {username} 
    </StyledUserWrapper>
    ); 
    };