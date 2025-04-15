import React, { useState } from 'react';
import { Range } from 'react-range';

type Genre = {
    id: string;
    name: string;
};

type Filters = {
    genres: string[];
    ratingRange: {
        min: number;
        max: number;
    };
};

type SideMenuProps = {
    genres: Genre[];
    onSearch: (query: string) => void;
    onFilterChange: (filters: Filters) => void;
    backgroundColor?: string;
};

const MIN = 0;
const MAX = 10;

const SideMenu: React.FC<SideMenuProps> = ({
    genres,
    onSearch,
    onFilterChange,
    backgroundColor = '#a3a3a3',
}) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
    const [ratingValues, setRatingValues] = useState<number[]>([MIN, MAX]);

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSearchQuery(value);
        onSearch(value);
    };

    const handleGenreToggle = (genreId: string) => {
        const updatedGenres = selectedGenres.includes(genreId)
        ? selectedGenres.filter(id => id !== genreId)
        : [...selectedGenres, genreId];
        setSelectedGenres(updatedGenres);
        onFilterChange({ genres: updatedGenres, ratingRange: { min: ratingValues[0], max: ratingValues[1] } });
    };

    const handleRatingChange = (values: number[]) => {
        setRatingValues(values);
        onFilterChange({ genres: selectedGenres, ratingRange: { min: values[0], max: values[1] } });
    };

    return (
        <aside
        className="w-64 min-h-screen max-w-full p-4 h-full"
        style={{ backgroundColor }}
        >
            <div className="logo-full">
                <img
                    src="/logo-full.svg"
                    alt="Revieuer"
                    className="w-full h-auto object-contain"
                />
            </div>
            <div>
                <input
                    type="text"
                    placeholder="Search movies..."
                    value={searchQuery}
                    onChange={handleSearchChange}
                    className="w-full p-2 border border-gray-300 rounded"
                />
            </div>

            <div className="mt-6">
                <h3 className="font-semibold mb-2">Genres</h3>
                <ul className="space-y-1">
                {genres.map(genre => (
                    <li key={genre.id}>
                    <label className="flex items-center space-x-2">
                        <input
                            type="checkbox"
                            checked={selectedGenres.includes(genre.id)}
                            onChange={() => handleGenreToggle(genre.id)}
                        />
                        <span>{genre.name}</span>
                    </label>
                    </li>
                ))}
                </ul>
            </div>

            <div className="mt-6">
                <h3 className="font-semibold mb-2">Rating</h3>
                <div className="text-sm text-gray-700 text-center mb-2">
                    {ratingValues[0]} - {ratingValues[1]}
                </div>
                <div className="w-4/5 mx-auto">
                <Range
                    step={0.5}
                    min={MIN}
                    max={MAX}
                    values={ratingValues}
                    onChange={handleRatingChange}
                    renderTrack={({ props, children }) => (
                        <div
                            {...props}
                            style={{
                                ...props.style,
                                height: '6px',
                                width: '100%',
                                backgroundColor: '#ccc',
                                borderRadius: '4px',
                            }}
                            >
                            {children}
                        </div>
                    )}
                    renderThumb={({ props }) => (
                        <div
                            {...props}
                                style={{
                                height: '16px',
                                width: '16px',
                                backgroundColor: '#4A90E2',
                                borderRadius: '50%',
                                boxShadow: '0 0 2px rgba(0,0,0,0.6)',
                                ...props.style,
                            }}
                        />
                    )}
                />
                </div>
            </div>
        </aside>
    );
};

export default SideMenu;
