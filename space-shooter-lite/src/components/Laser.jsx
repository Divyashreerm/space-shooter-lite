function Laser({ shipPosition }) {
  const positions = [
    "15%",
    "50%",
    "85%"
  ];

  return (
    <div
      className="laser"
      style={{
        left: positions[shipPosition]
      }}
    >
      🔴
    </div>
  );
}

export default Laser;