import React from "react";
import styled from "styled-components";

type GenreButtonProps = {
  name: string;
  selected: boolean;
  onClick: () => void;
};

const Button = styled.button<{ selected: boolean }>`
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 20px;
  font-size: 0.875rem;
  cursor: pointer;
  background-color: ${({ selected }) =>
    selected ? "#008001 !important" : "#e0e0e0"};
  color: ${({ selected }) => (selected ? "#ffffff" : "#333")};
  transition: background-color 0.2s ease;

  &:hover {
    background-color: ${({ selected }) => (selected ? "#357ABD" : "#d0d0d0")};
  }
`;

const GenreButton: React.FC<GenreButtonProps> = ({
  name,
  selected,
  onClick,
}) => {
  return (
    <Button selected={selected} onClick={onClick}>
      {name}
    </Button>
  );
};

export default GenreButton;
