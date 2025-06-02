/*
  StyledButton.tsx

  Using the `styled` library, creates a nice looking button. Gets a name and
  onClick function as parameters.
*/

import React from "react";
import styled from "styled-components";

type StyledButtonProps = {
  name: string;
  onClick: () => void;
};

const Button = styled.button`
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 20px;
  font-size: 0.875rem;
  cursor: pointer;
  background-color: ${"#e0e0e0"};
  color: ${"#333"};

  &:hover {
    background-color: ${"#d0d0d0"};
  }
`;

const StyledButton: React.FC<StyledButtonProps> = ({ name, onClick }) => {
  return <Button onClick={onClick}>{name}</Button>;
};

export default StyledButton;
