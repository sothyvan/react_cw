import React from "react";

export default function Joke({ id, text, likes, onLike, onDislike, isSelected }) {
  const jokeClassName = () => {
    return "joke" + (isSelected ? " selected" : "");
  };

  return (
    <div className={jokeClassName()}>
      <p>{text}</p>
      <p>Likes {likes}</p>
      <button
        onClick={() => {
          onLike();
          console.log(`like id: ${id} - NUmber of like: ${likes + 1}`);
        }}
      >
        👍
      </button>
      <button
        onClick={() => {
          onDislike();
          console.log(`dislike id: ${id}- NUmber of like: ${likes - 1}`);
        }}
      >
        👎
      </button>
    </div>
  );
}
