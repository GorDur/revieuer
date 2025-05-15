import React, { useCallback, useState } from "react";
import { Range } from "react-range";
import GenreButton from "./GenreButton";
import StyledButton from "./StyledButton";
import Search from "./Search";

type Genre = {
  genre: string;
};

export type Filters = {
  genres: string[];
  ratingRange: {
    min: number;
    max: number;
  };
};

const genres: Genre[] = [
  { genre: "Adventure" },
  { genre: "Family" },
  { genre: "Fantasy" },
  { genre: "Crime" },
  { genre: "Drama" },
  { genre: "Comedy" },
  { genre: "Animation" },
  { genre: "Sci-Fi" },
  { genre: "Sport" },
  { genre: "Action" },
  { genre: "Thriller" },
  { genre: "Mystery" },
  { genre: "Western" },
  { genre: "Romance" },
  { genre: "Biography" },
  { genre: "Horror" },
  { genre: "War" },
  { genre: "Musical" },
  { genre: "History" },
  { genre: "Music" },
  { genre: "Documentary" },
  { genre: "Short" },
  { genre: "Talk-Show" },
  { genre: "Game-Show" },
  { genre: "Reality-TV" },
  { genre: "News" },
  { genre: "Adult" },
];

const MIN = 0;
const MAX = 10;

type SideMenuProps = {
  onSearch: (query: string) => Promise<void>;
  backgroundColor?: string;
  loading: boolean;
  error: string | null;
  onApplyFilters: (newFilters: Filters) => void;
  onResetMovies: () => void;
};

const SideMenu: React.FC<SideMenuProps> = ({
  onSearch, // include this in destructuring
  backgroundColor = "#a3a3a3",
  loading,
  error,
  onApplyFilters,
  onResetMovies,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [ratingValues, setRatingValues] = useState<number[]>([MIN, MAX]);

  const handleSearch = () => {
    if (searchQuery.trim() !== "") {
      onSearch(searchQuery);
    }
  };

  const debounce = (func, delay) => {
    let timeout;
    return (...args) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => func(...args), delay);
    };
  };

  const debouncedSearch = debounce(handleSearch, 300);

  const handleGenreToggle = useCallback((genreId: string) => {
    setSelectedGenres((prev) =>
      prev.includes(genreId)
        ? prev.filter((id) => id !== genreId)
        : [...prev, genreId]
    );
  }, []);

  const handleRatingChange = (values: number[]) => {
    setRatingValues(values);
  };
  const debouncedRatingChange = debounce(handleRatingChange, 200);

  const handleApplyFilters = () => {
    const filters: Filters = {
      genres: selectedGenres,
      ratingRange: {
        min: ratingValues[0],
        max: ratingValues[1],
      },
    };

    console.log("Applying filters:", filters);

    if (
      JSON.stringify(filters.genres) !== JSON.stringify(selectedGenres) ||
      filters.ratingRange.min !== ratingValues[0] ||
      filters.ratingRange.max !== ratingValues[1]
    ) {
      onApplyFilters(filters);
    }
  };

  const handleReset = () => {
    setSearchQuery("");
    setSelectedGenres([]);
    setRatingValues([MIN, MAX]);
    onResetMovies(); // Call the parent function to reset the movies
  };

  return (
    <aside
      className="w-64 min-h-screen max-w-full p-4 h-full"
      style={{ backgroundColor }}
    >
      <div className="mt-2 pb-5">
        <StyledButton name="Show Start Movies" onClick={handleReset} />
      </div>

      <div>
        <Search
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onEnter={debouncedSearch}
        />

        {loading && <p>Loading...</p>}
        {error && <p>{error}</p>}
      </div>

      <div className="mt-6">
        <h3 className="font-semibold mb-2">Genres</h3>
        <div className="flex flex-wrap gap-2">
          {genres.map((genre) => (
            <GenreButton
              key={genre.genre}
              name={genre.genre}
              selected={selectedGenres.includes(genre.genre)}
              onClick={() => handleGenreToggle(genre.genre)}
            />
          ))}
        </div>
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
            onChange={debouncedRatingChange}
            renderTrack={({ props, children }) => (
              <div
                {...props}
                style={{
                  ...props.style,
                  height: "6px",
                  width: "100%",
                  backgroundColor: "#ccc",
                  borderRadius: "4px",
                }}
              >
                {children}
              </div>
            )}
            renderThumb={({ props }) => (
              <div
                {...props}
                style={{
                  height: "16px",
                  width: "16px",
                  backgroundColor: "#4A90E2",
                  borderRadius: "50%",
                  boxShadow: "0 0 2px rgba(0,0,0,0.6)",
                  ...props.style,
                }}
              />
            )}
          />
        </div>
      </div>

      <div className="mt-6">
        <h3 className="font-semibold mb-2">Apply filters</h3>
        <StyledButton name="Apply" onClick={handleApplyFilters} />
      </div>
    </aside>
  );
};

export default SideMenu;
