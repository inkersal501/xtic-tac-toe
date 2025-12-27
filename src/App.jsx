import { useState } from "react";
import "./App.css";

const WIN_PATTERNS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export default function App() {
  const [board, setBoard] = useState(Array(9).fill(""));
  const [turn, setTurn] = useState("X");
  const [winner, setWinner] = useState(null);
  const [scores, setScores] = useState({ X: 0, O: 0, D: 0 });

  const checkWinner = (newBoard) => {
    for (let pattern of WIN_PATTERNS) {
      const [a, b, c] = pattern;
      if (
        newBoard[a] &&
        newBoard[a] === newBoard[b] &&
        newBoard[a] === newBoard[c]
      ) {
        return pattern;
      }
    }
    return null;
  };

  const handleClick = (index) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = turn;
    setBoard(newBoard);

    const winPattern = checkWinner(newBoard);
    if (winPattern) {
      setWinner({ player: turn, pattern: winPattern });
      setScores((s) => ({ ...s, [turn]: s[turn] + 1 }));
    } else if (newBoard.every(Boolean)) {
      setWinner({ player: "Draw" });
      setScores((s) => ({ ...s, D: s.D + 1 }));
    } else {
      setTurn(turn === "X" ? "O" : "X");
    }
  };

  const restartRound = () => {
    setBoard(Array(9).fill(""));
    setWinner(null);
    setTurn("X");
  };

  const resetAll = () => {
    restartRound();
    setScores({ X: 0, O: 0, D: 0 });
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Tic-Tac-Toe</h1>

        <div className="scores">
          <span className="x">X: {scores.X}</span>
          <span>Draws: {scores.D}</span>
          <span className="o">O: {scores.O}</span>
        </div>

        <div className="status">
          {winner
            ? winner.player === "Draw"
              ? "It's a Draw!"
              : `Winner: ${winner.player}`
            : `Turn: ${turn}`}
        </div>

        <div className="board">
          {board.map((cell, i) => (
            <button
              key={i}
              className={`cell ${
                winner?.pattern?.includes(i) ? "win" : ""
              }`}
              onClick={() => handleClick(i)}
            >
              {cell}
            </button>
          ))}
        </div>

        <div className="actions">
          <button className="primary" onClick={restartRound}>
            {winner ? "Play Again" : "Restart Round"}
          </button>
          <button onClick={resetAll}>Reset All</button>
        </div>
      </div>
    </div>
  );
}
