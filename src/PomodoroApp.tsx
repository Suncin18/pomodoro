import { CustomDisplay } from "./pomodoro/components/CustomDisplay";
import { CustomTimer } from "./pomodoro/components/CustomTimer";
import { useTimer } from "./pomodoro/hooks/useTimer";
import { CustomHeader } from "./shared/components/CustomHeader";

export const PomodoroApp = () => {
    const {inclination, speed, calories, timer, startText, showReset, handleTimer, handleReset} = useTimer();
    
    return (
        <>
            {/* Header */}
            <CustomHeader title="Pomodoro" description="Rutina con caminadora" />

            <CustomDisplay inclination={inclination} speed={speed} calories={calories} />

            <CustomTimer 
                timer={timer} startText={startText} showReset={showReset} 
                handleTimer={handleTimer} handleReset={handleReset} />
        </>
    )
};