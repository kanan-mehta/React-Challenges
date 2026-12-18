import { useState } from "react";
import "./WikipediaSearch.css";

const WikipediaSearch = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [last5Terms, setLast5Terms] = useState([]);

  const handleSearch = async (e) => {
    e.preventDefault();
    const queryString = `https://en.wikipedia.org/w/api.php?action=opensearch&search=${searchTerm}&format=json&origin=*`;

    const response = await fetch(queryString);
    const data = await response.json();
    const searchResults = data[1].map((result, index) => ({
      id: index,
      title: result,
      link: data[3][index],
    }));
    setSearchResults(searchResults);
    updateLast5Terms(searchTerm);
  };

  const updateLast5Terms = (term) => {
    const length = last5Terms.length;
    if (length < 5) {
      setLast5Terms((prevTerms) => [
        ...prevTerms,
        { term, timestamp: new Date() },
      ]);
    } else {
      setLast5Terms((prevTerms) => [
        ...prevTerms.slice(1, 5),
        { term, timestamp: new Date() },
      ]);
    }
  };
  return (
    <div className="wiki-search">
      <h1 className="wiki-search__title">Wiki fetching</h1>
      <div className="wiki-search__form-panel">
        <form onSubmit={handleSearch}>
          <label className="wiki-search__label" htmlFor="search-input">
            Search:
          </label>
          <div className="wiki-search__input-row">
            <input
              type="text"
              id="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button type="submit">Submit</button>
          </div>
        </form>
      </div>
      <div className="wiki-search__content">
        <div className="wiki-search__section">
          <h2>Results</h2>
          <ul>
            {searchResults.map((result) => (
              <li key={result.id}>
                <a
                  href={result.link}
                  className="underline text-blue-500 hover:text-blue-700"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {result.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="wiki-search__section">
          <h2>Last 5 terms</h2>
          <ul>
            {[...last5Terms].reverse().map((termObj, index) => (
              <li key={index} className="wiki-search__term">
                <span className="wiki-search__term-name">{termObj.term}</span>
                <span className="wiki-search__term-time">
                  {termObj.timestamp.toLocaleString()}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default WikipediaSearch;
