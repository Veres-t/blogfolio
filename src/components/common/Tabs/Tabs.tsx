// src/components/common/Tabs/Tabs.tsx
import React, { FC } from "react";
import styled from "styled-components";

interface TabItem {
  label: string;      
  value: string;      
  disabled?: boolean; 
}

interface TabsProps {
  tabs: TabItem[];                   
  activeTab: string;                 
  onTabChange: (value: string) => void; 
  disabled?: boolean;                
}

export const Tabs: FC<TabsProps> = ({ tabs, activeTab, onTabChange, disabled }) => {
  return (
    <Wrapper>
      <TabList role="tablist">
        {tabs.map((tab) => (
          <TabButton
            key={tab.value}
            role="tab"
            aria-selected={tab.value === activeTab}
            aria-disabled={tab.disabled || disabled}
            $isActive={tab.value === activeTab}
            disabled={tab.disabled || disabled}
            onClick={() => !tab.disabled && !disabled && onTabChange(tab.value)}
          >
            {tab.label}
          </TabButton>
        ))}
      </TabList>
      <Content>Контент для вкладки: <b>{activeTab}</b></Content>
    </Wrapper>
  );
};

const Wrapper = styled.div`
  width: 400px;
  margin: 20px auto;
  font-family: sans-serif;
`;

const TabList = styled.div`
  display: flex;
  border-bottom: 1px solid #ccc;
`;

const TabButton = styled.button<{ $isActive?: boolean }>`
  padding: 10px 20px;
  border: none;
  background: transparent;
  font-size: 14px;
  font-weight: 500;
  color: ${({ disabled }) => (disabled ? "#bbb" : "black")};
  border-bottom: ${({ $isActive }) =>
    $isActive ? "2px solid black" : "2px solid transparent"};
  cursor: ${({ disabled }) => (disabled ? "not-allowed" : "pointer")};
  transition: color 0.2s, border-bottom 0.2s;

  &:hover {
    color: ${({ disabled, $isActive }) =>
      !disabled && !$isActive ? "blue" : undefined};
  }

  &:focus {
    outline: none;
    border-bottom: ${({ $isActive }) =>
      $isActive ? "2px solid black" : "2px dashed #999"};
  }
`;

const Content = styled.div`
  padding: 20px 0;
`;
