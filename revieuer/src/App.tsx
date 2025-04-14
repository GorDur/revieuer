/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react';
import SideMenu from './components/SideMenu';

const genres = [
  { id: 'action', name: 'Action' },
  { id: 'comedy', name: 'Comedy' },
  { id: 'drama', name: 'Drama' },
  // ... add more
];

const App: React.FC = () => {
  const handleSearch = (query: string) => {
    console.log('Searching for:', query);
  };

  const handleFilterChange = (filters: any) => {
    console.log('Filters updated:', filters);
  };

  return (
    <div className="flex">
      <SideMenu genres={genres} onSearch={handleSearch} onFilterChange={handleFilterChange} />
      <main className="flex-1 p-4"> {/* Movie list would go here */} </main>
    </div>
  );
};

export default App;
