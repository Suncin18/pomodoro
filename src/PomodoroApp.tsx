import { useEffect } from "react";
import { CustomDisplay } from "./pomodoro/components/CustomDisplay";
import { CustomTimer } from "./pomodoro/components/CustomTimer";
import { useTimer } from "./pomodoro/hooks/useTimer";
import { CustomHeader } from "./shared/components/CustomHeader";

export const PomodoroApp = () => {
    useEffect(() => {
        let wakeLock: WakeLockSentinel | null = null;

        const requestWakeLock = async () => {
            try {
                wakeLock = await navigator.wakeLock.request('screen');
            } catch (err) {
                console.log('Wake Lock no disponible');
            }
        };

        requestWakeLock();

        return () => {
            wakeLock?.release();
        };
    }, []);

    const {inclination, speed, calories, seconds, timer, startText, showReset, handleTimer, handleReset} = useTimer();
    
    return (
        <>
            {/* Header */}
            <CustomHeader title="Pomodoro" description="Rutina con caminadora" />

            <CustomDisplay inclination={inclination} speed={speed} calories={calories} />

            <CustomTimer 
                seconds={seconds} timer={timer} startText={startText} showReset={showReset} 
                handleTimer={handleTimer} handleReset={handleReset} />
        </>
    )
};