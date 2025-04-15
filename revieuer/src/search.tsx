import { useState } from 'react';

function search() {
    const [searchTerm, setSearchTerm] = useState('');
    const [results, setResults] = useState(null);

    const options = {
    method: 'GET',
    headers: {
        'x-rapidapi-key': import.meta.env.VITE_RAPIDAPI_KEY,
        'x-rapidapi-host': import.meta.env.VITE_RAPIDAPI_HOST
    }
    };
    async function handleClick(){
        if (!searchTerm) {
            alert('Please enter a search term');
            return;
        }
        const url = `https://imdb-com.p.rapidapi.com/search?searchTerm=${encodeURIComponent(searchTerm)}`;
        
        try {
            const response = await fetch(url, options);
            const result = await response.json();
            console.log(result);
            setResults(result);
        } catch (error) {
            console.error(error);
        }
    }

  return (
    <div>
        <h1>Testing API</h1>
        <input
        type="text"
        placeholder="Enter a search term"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button onClick={handleClick}>Fetch Data</button>

      {results && (
        <pre style={{ textAlign: 'left', marginTop: '1rem' }}>
          {JSON.stringify(results, null, 2)}
        </pre>
      )}
    </div>
  );
}

export default search;