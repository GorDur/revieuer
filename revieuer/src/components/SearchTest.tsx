import { useState } from "react";

// Type definitions for your API response
interface TitleText {
  text: string;
  isOriginalTitle: boolean;
}

interface PrimaryImage {
  url: string;
  // Include other image properties if needed
}

interface Entity {
  primaryImage?: PrimaryImage;
  titleText: TitleText;
  // Include additional properties if needed
}

interface Node {
  entity: Entity;
}

interface Edge {
  node: Node;
}

function Search() {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState<Edge[]>([]);

  const options = {
    method: "GET",
    headers: {
      "x-rapidapi-key": import.meta.env.VITE_RAPIDAPI_KEY,
      "x-rapidapi-host": import.meta.env.VITE_RAPIDAPI_HOST,
    },
  };

  async function handleClick() {
    if (!searchTerm) {
      alert("Please enter a search term");
      return;
    }
    const url = `https://imdb-com.p.rapidapi.com/search?searchTerm=${encodeURIComponent(
      searchTerm
    )}`;

    try {
      const response = await fetch(url, options);
      const result = await response.json();
      // Update state with the properly typed data
      setResults(result?.data?.mainSearch?.edges || []);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 text-center">Testing API</h1>
      <div className="flex items-center mb-6">
        <input
          type="text"
          placeholder="Enter a search term"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-grow border border-gray-300 rounded p-2 mr-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={handleClick}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded transition duration-200"
        >
          Fetch Data
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {results.map((edge, index) => {
          const entity = edge.node.entity;
          const imgUrl = entity.primaryImage?.url;
          const title = entity.titleText.text;

          return (
            <div
              key={index}
              className="border rounded shadow hover:shadow-md transition p-4"
            >
              {imgUrl && (
                <img
                  src={imgUrl}
                  alt={title}
                  className="w-full h-auto mb-4 rounded"
                />
              )}
              <h2 className="text-xl font-semibold text-center">{title}</h2>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Search;
