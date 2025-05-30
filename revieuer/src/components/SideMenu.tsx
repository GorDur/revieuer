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
  searchQuery: string;
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
  backgroundColor?: string;
  loading: boolean;
  error: string | null;
  onApplyFilters: (newFilters: Filters, currentSearch: string) => void;
  onResetMovies: () => void;
};

const SideMenu: React.FC<SideMenuProps> = ({
  onSearch,
  searchQuery,
  setSearchQuery,
  backgroundColor = "#a3a3a3",
  loading,
  error,
  onApplyFilters,
  onResetMovies,
}) => {
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [ratingValues, setRatingValues] = useState<number[]>([MIN, MAX]);
  const [showGenres, setShowGenres] = useState(false);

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

  const handleApplyFilters = () => {
    const filters: Filters = {
      genres: selectedGenres,
      ratingRange: {
        min: ratingValues[0],
        max: ratingValues[1],
      },
    };

    console.log("Applying filters:", filters);
    onApplyFilters(filters, searchQuery);
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedGenres([]);
    setRatingValues([MIN, MAX]);
    onResetMovies();
  };

  return (
    <aside
      className="w-64 h-screen p-4 overflow-y-auto bg-[#a3a3a3]"
      style={{
        height: "calc(100vh - 64px)",
      }}
    >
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
        <div
          onClick={() => setShowGenres((prev) => !prev)}
          className="flex items-center justify-between cursor-pointer font-semibold mb-2 transition ease-in-out duration-200"
        >
          <h3 className="text-base">Genres</h3>
          <span className="text-lg">{showGenres ? "-" : "+"}</span>
        </div>

        {showGenres && (
          <div className="flex flex-wrap gap-2 overflow-y-auto p-2 rounded">
            {genres.map((genre) => (
              <span
                key={genre.genre}
                onClick={() => handleGenreToggle(genre.genre)}
                className={`text-sm px-3 py-1 rounded-full border ${
                  selectedGenres.includes(genre.genre)
                    ? "bg-[#008001] text-white"
                    : "bg-gray-100 text-black hover:bg-gray-200"
                }`}
              >
                {genre.genre}
              </span>
            ))}
          </div>
        )}

        {selectedGenres.length > 0 && (
          <div className="mt-3">
            <h4 className="text-sm font-semibold mb-1">Selected:</h4>
            <div className="flex flex-wrap gap-2">
              {selectedGenres.map((genre) => (
                <span
                  key={genre}
                  className="text-sm bg-[#008001] text-white px-3 py-1 rounded-full flex items-center"
                >
                  {genre}
                  <span
                    onClick={() => handleGenreToggle(genre)}
                    className="ml-1 text-xs cursor-pointer hover:text-gray-300"
                  >
                    ×
                  </span>
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="mt-6">
        <h3 className="font-semibold mb-2">Rating</h3>
        <div className="text-sm text-white text-center mb-2">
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
                  backgroundColor: "#008001",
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

      <div className="mt-6">
        <h3 className="font-semibold mb-2">Reset filters</h3>
        <StyledButton name="Reset" onClick={handleResetFilters} />
      </div>
    </aside>
  );
};

export default SideMenu;
