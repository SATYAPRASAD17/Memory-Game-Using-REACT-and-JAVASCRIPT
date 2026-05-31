import { GameHeader } from "./components/GameHeader";
import { Card } from "./components/Card";
import { useState } from "react";

const cardValues =[
  "🍎",
  "🍊",
  "🍐",
  "🍌",
  "🍉",
  "🍇",
  "🍍",
  "🫐",
  "🍎",
  "🍊",
  "🍐",
  "🍌",
  "🍉",
  "🍇",
  "🍍",
  "🫐",
];

const createShuffledCards = () => {
  const shuffledValues = [...cardValues];

  for (let index = shuffledValues.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    const currentValue = shuffledValues[index];
    shuffledValues[index] = shuffledValues[randomIndex];
    shuffledValues[randomIndex] = currentValue;
  }

  return shuffledValues.map((value, index) => ({
    id: index,
    value,
    isFlipped: false,
    isMatched: false,
  }));
};

function App() {
  const [cards, setCards] = useState(createShuffledCards);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchMessage, setMatchMessage] = useState("");
  const [gameMessage, setGameMessage] = useState("");
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(10);

  const restartGame = () => {
    setCards(createShuffledCards());
    setFlippedCards([]);
    setMatchMessage("");
    setGameMessage("");
    setScore(0);
    setMoves(10);
  };

  const handleCardClick = (card) => {
    //Will not allow if it is matched

    if (
      card.isFlipped ||
      card.isMatched ||
      flippedCards.length === 2 ||
      moves === 0 ||
      gameMessage
    ) {
      return;
    }
    setMatchMessage("");
    //update card is flipped
    const newCards = cards.map((c) => {
      if (c.id === card.id) {
        return {...c, isFlipped: true};
      } else {
        return c;
      }
    });
    setCards(newCards);

    const newFlippedCards = [...flippedCards, card.id];
    setFlippedCards(newFlippedCards);

    if (newFlippedCards.length !== 2) {
      return;
    }

    const firstCard = cards.find((c) => c.id === newFlippedCards[0]);

    if (firstCard.value === card.value) {
      const matchedCards = newCards.map((c) => {
        if (newFlippedCards.includes(c.id)) {
          return { ...c, isMatched: true };
        }

        return c;
      });
      setCards(matchedCards);
      setFlippedCards([]);
      setMatchMessage("matched!");
      setScore((currentScore) => {
        const nextScore = currentScore + 1;

        if (nextScore === 8) {
          setGameMessage("You won the game");
        }

        return nextScore;
      });
    } else {
      //flip back card1,card2
      setMoves((currentMoves) => {
        const nextMoves = Math.max(currentMoves - 1, 0);

        if (nextMoves === 0 && score !== 8) {
          setGameMessage("You lost the game!");
        }

        return nextMoves;
      });

      setTimeout(() => {
        const flippedBackCard = newCards.map((c) => {
          if (newFlippedCards.includes(c.id)) {
            return {...c, isFlipped: false};
          } else {
            return c;
          }
        });
        setCards(flippedBackCard);
        setFlippedCards([]);
      }, 1000);
    }
};

  return(
  <div className="app">
     <GameHeader score={score} moves={moves} />
    {matchMessage && <div className="match-message">{matchMessage}</div>}
    <div className="game-board">
      <div className="cards-grid">
        {cards.map((card) => (
          <Card key={card.id} card={card} onClick={handleCardClick}/>
        ))}
      </div>
      {gameMessage && (
        <div className="game-overlay">
          <div className="win-message">
            <h2>{gameMessage}</h2>
            <button className="reset-btn" onClick={restartGame}>
              Restart
            </button>
          </div>
        </div>
      )}
    </div>
  </div>
  );
}

export default App
