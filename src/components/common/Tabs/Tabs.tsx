import React, { FC } from "react";
import styled, { css } from "styled-components";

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

export const Tabs: FC<TabsProps> = ({
  tabs,
  activeTab,
  onTabChange,
  disabled = false,
}) => {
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
            $isDisabled={tab.disabled || disabled}
            onClick={() =>
              !tab.disabled && !disabled && onTabChange(tab.value)
            }
          >
            {tab.label}
          </TabButton>
        ))}
      </TabList>
      <Content>Контент для вкладки: <b>{activeTab}</b></Content>
    </Wrapper>
  );
};

export default Tabs;

const Wrapper = styled.div`
  width: 400px;
  margin: 20px auto;
  font-family: sans-serif;
`;

const TabList = styled.div`
  display: flex;
  border-bottom: 1px solid ${({ theme }) => theme.cardBorder};
`;

const TabButton = styled.button<{ $isActive?: boolean; $isDisabled?: boolean }>`
  padding: 10px 20px;
  border: none;
  background: transparent;
  font-size: 14px;
  font-weight: 500;
  cursor: ${({ $isDisabled }) => ($isDisabled ? "not-allowed" : "pointer")};
  color: ${({ $isActive, $isDisabled, theme }) => {
    if ($isDisabled) return theme.disabledText;
    if ($isActive) return theme.text;
    return theme.text;
  }};
  border-bottom: ${({ $isActive, theme }) =>
    $isActive ? `2px solid ${theme.primary}` : "2px solid transparent"};
  transition: color 0.2s, border-bottom 0.2s;

  &:hover {
    ${({ $isActive, $isDisabled, theme }) =>
      !$isActive &&
      !$isDisabled &&
      css`
        color: ${theme.primary};
      `}
  }

  &:focus {
    outline: none;
    border-bottom: ${({ $isActive, theme }) =>
      $isActive ? `2px solid ${theme.primary}` : `2px dashed ${theme.cardBorder}`};
  }
`;

const Content = styled.div`
  padding: 20px 0;
  color: ${({ theme }) => theme.text};
`;
