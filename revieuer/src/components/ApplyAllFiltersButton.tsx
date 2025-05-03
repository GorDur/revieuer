import React from "react";
import styled from "styled-components";

type ApplyAllFiltersButtonProps = {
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

const ApplyAllFiltersButton: React.FC<ApplyAllFiltersButtonProps> = ({
  name,
  onClick,
}) => {
  return <Button onClick={onClick}>{name}</Button>;
};

export default ApplyAllFiltersButton;
