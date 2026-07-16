function Enemy({ lane, top }) {
    const position = [
        '15%',
        '50%',
        '85%'
    ];

    return (
        <div className="enemy"
            style={{
                left: position[lane],
                top: top + "px"
            }}>
            🦠
        </div>
    );
}
export default Enemy;