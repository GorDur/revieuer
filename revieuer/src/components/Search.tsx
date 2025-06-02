/*
  Search.tsx

  Uses a styled input from the `styled` library.
*/

import React from "react";
import styled from "styled-components";

const Input = styled.input`
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 1rem;
  &:focus {
    outline: none;
    border-color: #4a90e2;
    box-shadow: 0 0 0 2px rgba(74, 144, 226, 0.2);
  }
`;

type SearchProps = {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onEnter?: () => void;
};

const Search: React.FC<SearchProps> = ({ value, onChange, onEnter }) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && onEnter) {
      onEnter();
    }
  };

  return (
    <Input
      type="text"
      placeholder="Search movies..."
      value={value}
      onChange={onChange}
      onKeyDown={handleKeyDown}
    />
  );
};

export default Search;
