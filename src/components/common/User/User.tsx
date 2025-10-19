import React from "react";
import styled from "styled-components";

interface IUser{
username: string;
}


export const User: React.FC<IUser> = ({ username }) => { 
    const initials = username
    .split(' ')
    .map((word) => word[0]?.toUpperCase())
    .join('');

return ( 
<StyledUserWrapper> 
    <Avatar>{initials}</Avatar>{' '}
   <StyledUser>{username}</StyledUser>
    </StyledUserWrapper>
    ); 
    };


const StyledUserWrapper = styled.div`
display: flex;
align-items: center;
justify-content: center;
gap: 10px;
padding: 10px 10px;
border-radius: 5px;
background-color: #4619f7ff;
color: white; 
font-weight: bold;
font-size:18px;
width: fit-content;    
margin-left: 20px; 
`;

const Avatar = styled.div`
border-radius: 5px;
background-color: #5b70cfff; 
color: white;
padding: 8px 8px;
display: flex;
align-items: center;
justify-content: center;
font-weight: bold;
font-size:18px;
`;

const StyledUser = styled.div`
  color: white;
  font-size: 16px;
  font-weight: bold;
  width: fit-content;
  padding: 4px;
`;