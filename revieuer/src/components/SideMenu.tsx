import React, { useState } from "react";
import { Range } from "react-range";
import GenreButton from "./GenreButton";
import ApplyAllFiltersButton from "./ApplyAllFiltersButton";
import Search from "./Search";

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

const genres: Genre[] = [
  { id: "action", name: "Action" },
  { id: "adventure", name: "Adventure" },
  { id: "animation", name: "Animation" },
  { id: "biography", name: "Biography" },
  { id: "comedy", name: "Comedy" },
  { id: "crime", name: "Crime" },
  { id: "documentary", name: "Documentary" },
  { id: "drama", name: "Drama" },
  { id: "family", name: "Family" },
  { id: "fantasy", name: "Fantasy" },
  { id: "film-noir", name: "Film-noir" },
  { id: "game-show", name: "Game-show" },
  { id: "history", name: "History" },
  { id: "horror", name: "Horror" },
  { id: "music", name: "Music" },
  { id: "musical", name: "Musical" },
  { id: "mystery", name: "Mystery" },
  { id: "news", name: "News" },
  { id: "reality-tv", name: "Reality-TV" },
  { id: "romance", name: "Romance" },
  { id: "sci-fi", name: "Sci-Fi" },
  { id: "short", name: "Short" },
  { id: "sport", name: "Sport" },
  { id: "talk-show", name: "Talk-Show" },
  { id: "thriller", name: "Thriller" },
  { id: "war", name: "War" },
  { id: "western", name: "Western" },
];

const MIN = 0;
const MAX = 10;
type SideMenuProps = {
  searchMovies: (query: string) => void;
  backgroundColor?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  results: any[]; // can refine later
  loading: boolean;
  error: string | null;
};

const SideMenu: React.FC<SideMenuProps> = ({
  searchMovies,
  backgroundColor = "#a3a3a3",
  results,
  loading,
  error,
}) => {
  // Keep local UI state
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [ratingValues, setRatingValues] = useState<number[]>([MIN, MAX]);

  const handleSearch = () => {
    if (searchQuery.trim() !== "") {
      searchMovies(searchQuery); // directly call this
    }
  };

  const handleGenreToggle = (genreId: string) => {
    const updatedGenres = selectedGenres.includes(genreId)
      ? selectedGenres.filter((id) => id !== genreId)
      : [...selectedGenres, genreId];
    setSelectedGenres(updatedGenres);
  };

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

    console.log("Applying search for:", searchQuery);
    console.log("Applying filters:", filters);

    console.log(results);

    // apply filters to results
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
        <Search
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onEnter={handleSearch}
        />

        {loading && <p>Loading...</p>}
        {error && <p>{error}</p>}
      </div>

      <div className="mt-6">
        <h3 className="font-semibold mb-2">Genres</h3>
        <div className="flex flex-wrap gap-2">
          {genres.map((genre) => (
            <GenreButton
              key={genre.id}
              name={genre.name}
              selected={selectedGenres.includes(genre.id)}
              onClick={() => handleGenreToggle(genre.id)}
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
        <ApplyAllFiltersButton name="Apply" onClick={handleApplyFilters} />
      </div>
    </aside>
  );
};

export default SideMenu;
