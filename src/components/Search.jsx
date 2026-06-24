import React from "react";
import search from "../assets/search.svg";

const Search = ({searchTerm, setSearchTerm}) => {
  return (
    <div className="search">
      <div>
        <img src={search}
         alt="search" />

        <input
          type="text"
          placeholder="search movies as you want!"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
      </div>
    </div>
  );
};

export default Search;
