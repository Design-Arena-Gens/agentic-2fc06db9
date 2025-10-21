'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

type Player = 'X' | 'O' | null;

export default function Home() {
  const [board, setBoard] = useState<Player[]>(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [gameOver, setGameOver] = useState(false);

  const winner = calculateWinner(board);
  const currentPlayer = isXNext ? 'X' : 'O';

  function handleClick(index: number) {
    if (board[index] || winner || gameOver) return;

    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);
    setIsXNext(!isXNext);

    const newWinner = calculateWinner(newBoard);
    if (newWinner || newBoard.every(cell => cell !== null)) {
      setGameOver(true);
    }
  }

  function resetGame() {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setGameOver(false);
  }

  function getStatus() {
    if (winner) {
      return `Winner: ${winner}`;
    } else if (board.every(cell => cell !== null)) {
      return "It's a draw!";
    } else {
      return `Next player: ${currentPlayer}`;
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-4xl font-bold">Tic Tac Toe</CardTitle>
          <CardDescription className="text-lg mt-2">{getStatus()}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-3 gap-2">
            {board.map((cell, index) => (
              <Button
                key={index}
                onClick={() => handleClick(index)}
                variant="outline"
                className="h-24 text-4xl font-bold hover:bg-blue-50 dark:hover:bg-gray-700 transition-colors"
                disabled={!!cell || gameOver}
              >
                {cell && (
                  <span className={cell === 'X' ? 'text-blue-600' : 'text-red-600'}>
                    {cell}
                  </span>
                )}
              </Button>
            ))}
          </div>
          <Button
            onClick={resetGame}
            className="w-full"
            size="lg"
          >
            New Game
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

function calculateWinner(board: Player[]): Player {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (const [a, b, c] of lines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }

  return null;
}
