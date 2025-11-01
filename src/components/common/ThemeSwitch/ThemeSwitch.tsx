// src/components/common/ThemeSwitch/ThemeSwitch.tsx
declare module 'styled-components' {
export interface DefaultTheme {
background: string;
text: string;
primary: string;
cardBorder: string;
error: string;
inputBorder: string;
inputBackground: string;
disabledBackground: string;
disabledText: string;
disabledBorder: string;
inputGridBackground: string;
}
}

export const lightTheme = {
background: '#f9f9f9',      
text: '#333333',              
primary: '#1e90ff',          
cardBorder: '#dcdcdc',    
error: '#e63946',             
inputBorder: '#c0c0c0',       
inputBackground: '#ffffff',   
disabledBackground: '#f0f0f0',
disabledText: '#9e9e9e',
disabledBorder: '#d1d1d1',
inputGridBackground: '#e8e8e8',
};

export const darkTheme = {
background: '#1f1f1f',        
text: '#eaeaea',            
primary: '#3399ff',          
cardBorder: '#3a3a3a',       
error: '#ff6b6b',             
inputBorder: '#555555',
inputBackground: '#2e2e2e',
disabledBackground: '#262626',
disabledText: '#999999',
disabledBorder: '#444444',
inputGridBackground: '#383838',
};
