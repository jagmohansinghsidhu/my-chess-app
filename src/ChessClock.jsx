import React, { useState, useEffect } from 'react';

const ChessClock = () => {
  const initialTime = 0; 
  const [timeWhite, setTimeWhite] = useState(initialTime);
  const [timeBlack, setTimeBlack] = useState(initialTime);
  const [isActive, setIsActive] = useState(false);
  const [activePlayer, setActivePlayer] = useState('white'); 
  
  // State for player names
  const [whiteName, setWhiteName] = useState('Player 1');
  const [blackName, setBlackName] = useState('Player 2');

  useEffect(() => {
    let interval = null;

    if (isActive) {
      interval = setInterval(() => {
        if (activePlayer === 'white') {
          setTimeWhite((prevTime) => prevTime + 1);
        } else {
          setTimeBlack((prevTime) => prevTime + 1);
        }
      }, 1000);
    } else {
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [isActive, activePlayer]);

  const formatTime = (timeInSeconds) => {
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = timeInSeconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleClockPress = (playerColour) => {
    if (activePlayer === playerColour || !isActive) {
      if (!isActive) {
        setIsActive(true); 
      }
      setActivePlayer(playerColour === 'white' ? 'black' : 'white');
    }
  };

  const handleReset = () => {
    setIsActive(false);
    setTimeWhite(initialTime);
    setTimeBlack(initialTime);
    setActivePlayer('white');
  };

  const handlePause = () => {
    setIsActive(false);
  };

  const styles = {
    container: {
      display: 'flex',
      flexDirection: 'column',
      height: '100dvh', 
      width: '100%',
      margin: 0,
      padding: 0,
      fontFamily: 'sans-serif',
      overflow: 'hidden',
      backgroundColor: '#111827'
    },
    playerArea: (isTop, isWhite, isActivePlayer) => {
      let bgColour = isWhite ? '#e5e7eb' : '#374151'; 
      
      if (isActivePlayer && isActive) {
        bgColour = isWhite ? '#ffffff' : '#4b5563'; 
      } else if (!isActivePlayer && isActive) {
        bgColour = isWhite ? '#9ca3af' : '#1f2937'; 
      }

      return {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        border: 'none',
        outline: 'none',
        touchAction: 'manipulation', 
        backgroundColor: bgColour,
        color: isWhite ? '#000000' : '#ffffff',
        transform: isTop ? 'rotate(180deg)' : 'none', 
        transition: 'background-color 0.1s ease-in-out',
        cursor: 'pointer'
      };
    },
    timeText: {
      fontSize: '25vmin', 
      fontWeight: 'bold',
      WebkitUserSelect: 'none', 
      userSelect: 'none',
      lineHeight: '1'
    },
    nameInput: {
      backgroundColor: 'transparent',
      border: 'none',
      borderBottom: '2px solid currentColor',
      color: 'inherit',
      fontSize: '6vmin',
      fontWeight: '600',
      textAlign: 'center',
      outline: 'none',
      width: '60%',
      marginBottom: '2vmin',
      opacity: 0.8
    },
    middleBar: {
      height: '80px',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#111827',
      gap: '20px'
    },
    controlBtn: {
      padding: '12px 24px',
      fontSize: '1.2rem',
      border: 'none',
      borderRadius: '8px',
      backgroundColor: '#3b82f6',
      color: 'white',
      fontWeight: 'bold',
      cursor: 'pointer'
    }
  };

  return (
    <div style={styles.container}>
      {/* Top Player (Black Pieces) */}
      <div 
        style={styles.playerArea(true, false, activePlayer === 'black')}
        onClick={() => handleClockPress('black')}
      >
        <input 
          type="text" 
          value={blackName}
          onChange={(e) => setBlackName(e.target.value)}
          onClick={(e) => e.stopPropagation()} 
          style={styles.nameInput}
          maxLength="15"
          placeholder="Player Name"
        />
        <span style={styles.timeText}>{formatTime(timeBlack)}</span>
      </div>

      {/* Middle Control Bar */}
      <div style={styles.middleBar}>
        <button style={styles.controlBtn} onClick={handlePause}>
          Pause
        </button>
        <button style={{...styles.controlBtn, backgroundColor: '#ef4444'}} onClick={handleReset}>
          Reset
        </button>
      </div>

      {/* Bottom Player (White Pieces) */}
      <div 
        style={styles.playerArea(false, true, activePlayer === 'white')}
        onClick={() => handleClockPress('white')}
      >
        <input 
          type="text" 
          value={whiteName}
          onChange={(e) => setWhiteName(e.target.value)}
          onClick={(e) => e.stopPropagation()} 
          style={styles.nameInput}
          maxLength="15"
          placeholder="Player Name"
        />
        <span style={styles.timeText}>{formatTime(timeWhite)}</span>
      </div>
    </div>
  );
};

export default ChessClock;