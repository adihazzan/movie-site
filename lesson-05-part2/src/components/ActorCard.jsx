import "./ActorCard.css";

function ActorCard({
  id,
  name,
  birthYear,
  country,
  popularity,
  oscars,
  photo,
  movieCount,
  selected,
  onSelect,
}) {
  return (
    <article
      className={
        selected
          ? "actor-card actor-card--clickable actor-card--selected"
          : "actor-card actor-card--clickable"
      }
      onClick={() => onSelect(id)}
    >
      <div className="actor-card__photo">
        <img src={photo} alt={name} />
        {oscars > 0 && (
          <span className="actor-card__badge">★ {oscars} אוסקר</span>
        )}
      </div>
      <div className="actor-card__body">
        <h3 className="actor-card__name">{name}</h3>
        <p className="actor-card__meta">
          {country} · {birthYear}
        </p>
        <div className="actor-card__footer">
          <span className="actor-card__movies">{movieCount} סרטים</span>
          <span className="actor-card__popularity">♥ {popularity}</span>
        </div>
      </div>
    </article>
  );
}

export default ActorCard;