function Controls({ moveLeft, moveRight, shoot }) {
  return (
    <div className="controls">
      <button onClick={moveLeft}>⬅️ Left</button>
      <button onClick={shoot}>🔫 Shoot</button>
      <button onClick={moveRight}>Right ➡️</button>
    </div>
  );
}

export default Controls;