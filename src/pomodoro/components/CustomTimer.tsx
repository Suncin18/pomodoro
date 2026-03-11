interface Props {
    seconds: number;
    timer: string;
    startText: string;
    showReset: boolean;
    handleTimer: () => void;
    handleReset: () => void;
};

export const CustomTimer = ({seconds, timer, startText, showReset, handleTimer, handleReset}: Props) => {
    const circle = seconds * -12.56;
    return (
         <div className="timer-container">
            <div className="timer-circle">
                <svg width="260" height="260" viewBox="0 0 260 260">
                    <circle className="track" cx="130" cy="130" r="120"/>
                    <circle className="progress" cx="130" cy="130" r="120" 
                            style={{strokeDashoffset: circle}} />
                </svg>
                <span className="time-display">{timer}</span>
            </div>
            <div style={{display:'flex', justifyContent:'space-evenly', width:'250px'}}>
                <button className="btn-pause" onClick={handleTimer}>{startText}</button>
                <button 
                    className="btn-pause" 
                    style={{display: showReset ? 'block' : 'none'}}
                    onClick={handleReset}
                >Reiniciar</button>
            </div>
        </div>
    );
};