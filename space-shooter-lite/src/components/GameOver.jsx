function GameOver({ onRestart }) {
  return (
    <div className="game-over">
      <h2>🎮 Game Over</h2>


      <button onClick={onRestart}>
        🔄 Play Again
      </button>
    </div>
  );
}

export default GameOver;