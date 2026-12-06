import { useState } from "react";
import ActorList from "./ActorList.jsx";
import ActorsToolbar from "./ActorsToolbar.jsx";
import { actors } from "../data/actors.js";

function ActorsPage() {
  const [query, setQuery] = useState("");
  const [onlyOscars, setOnlyOscars] = useState(false);
  const [country, setCountry] = useState("all");
  const [sortBy, setSortBy] = useState("name");

  const countries = actors
    .map(actor => actor.country)
    .filter((c, index, arr) => arr.indexOf(c) === index);

  const popular = actors.filter(actor => actor.popularity >= 90);

  const text = query.trim().toLowerCase();
  let shownActors = actors;
  if (onlyOscars) {
    shownActors = shownActors.filter(actor => actor.oscars >= 1);
  }
  if (country !== "all") {
    shownActors = shownActors.filter(actor => actor.country === country);
  }
  if (text !== "") {
    shownActors = shownActors.filter(actor =>
      actor.name.toLowerCase().includes(text)
    );
  }
  shownActors = [...shownActors].sort(compareActors);

  const isFiltered = onlyOscars || country !== "all" || text !== "";

  function compareActors(a, b) {
    if (sortBy === "age") {
      return b.birthYear - a.birthYear;
    }
    if (sortBy === "popularity") {
      return b.popularity - a.popularity;
    }
    if (sortBy === "movies") {
      return b.movieIds.length - a.movieIds.length;
    }
    return a.name.localeCompare(b.name);
  }

  function toggleOscars() {
    setOnlyOscars(!onlyOscars);
  }

  function resetFilters() {
    setOnlyOscars(false);
    setQuery("");
    setCountry("all");
  }

  return (
    <>
      <section className="page__intro">
        <h1>השחקנים</h1>
        <p>מי משחק בסרטים שבקטלוג שלנו.</p>
      </section>
      <ActorList title='שחקנים פופולריים' actors={popular} ></ActorList>
      <div className="toolbar">
        <ActorsToolbar
          query={query}
          onQueryChange={setQuery}
          country={country}
          onCountryChange={setCountry}
          countries={countries}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />
        <button
          className={onlyOscars ? "btn btn--active" : "btn"}
          onClick={toggleOscars}
        >
          רק זוכי אוסקר
        </button>
        {isFiltered && (
          <button className="btn" onClick={resetFilters}>
            ניקוי
          </button>
        )}
      </div>

      <ActorList
        title={`כל השחקנים (${shownActors.length})`}
        actors={shownActors}
      />
    </>
  );
}

export default ActorsPage;