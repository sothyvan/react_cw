import React from "react";

import Joke from "./Joke";

export default function App() {
  const jokes = [
    {
      id: 1,
      text: "Why was the math book sad? Because it had too many problems",
    },
    {
      id: 2,
      text: "Why was the computer cold? Because it left its Windows open",
    },
    {
      id: 3,
      text: "Why did the banana go to the doctor? Because it wasn't peeling well!",
    },
  ];

  const [likesById, setLikesById] = React.useState(() => {
    return jokes.reduce((acc, joke) => {
      acc[joke.id] = 0;
      return acc;
    }, {});
  });

  const handleLikeChange = (id, delta) => {
    setLikesById((prev) => ({
      ...prev,
      [id]: prev[id] + delta,
    }));
  };

  const maxLikes = Math.max(...jokes.map((joke) => likesById[joke.id]));
  const selectedJokeId =
    maxLikes > 0
      ? jokes.find((joke) => likesById[joke.id] === maxLikes)?.id
      : null;

  return (
    <div className="">
      <h1>Vietnamese Jokes</h1>

      {jokes.map((joke) => (
        <Joke
          key={joke.id}
          id={joke.id}
          text={joke.text}
          likes={likesById[joke.id]}
          onLike={() => handleLikeChange(joke.id, 1)}
          onDislike={() => handleLikeChange(joke.id, -1)}
          isSelected={joke.id === selectedJokeId}
        />
      ))}
    </div>
  );
}
