import { useEffect, useRef, useState } from "react";

export const useTimer = () => {
    const [minutes, setMinutes] = useState(0);
    const [seconds, setSeconds] = useState(0);
    const timer = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    const [startText, setStartText] = useState("Iniciar");

    const [showReset, setShowReset] = useState(false);
    const intervalRef = useRef<number | null>(null);
    const [isRunning, setIsRunning] = useState(false);

    const [isFlashing, setIsFlashing] = useState(false);
    const flasherRef = useRef<number | null>(null);
    let inclination, speed, calories = 0;

    if (minutes < 5) {
        inclination = 7; speed = 3; calories = 48;
    } else if (minutes < 8) {
        inclination = 8; speed = 3.9; calories = 74;
    } else if (minutes < 16) {
        inclination = 10; speed = 3.7; calories = 176;
    } else if (minutes < 19) {
        inclination = 7; speed = 3.5; calories = 203;
    } else if (minutes < 21) {
        inclination = 8; speed = 3.5; calories = 216;
    } else {
        inclination = 10; speed = 3.4; calories = 350;
    }

    useEffect(() => {
        if (minutes === 5 || minutes === 8 || minutes === 16 || minutes === 19 || minutes === 21) {
            clearInterval(intervalRef.current!);
            intervalRef.current = null;
            setIsRunning(false);
            setStartText("Reanudar");

            // Parpadeo
            setIsFlashing(true);
            let isWhite = false;
            flasherRef.current = setInterval(() => {
                document.body.style.backgroundColor = isWhite ? '#242424' : '#ffffff';
                isWhite = !isWhite;
            }, 500);
        }
    }, [minutes]);

    const handleTimer = () => {
        setShowReset(true);
        
        if(isFlashing){
            clearInterval(flasherRef.current!);
            flasherRef.current = null;
            document.body.style.backgroundColor = '#242424';
            setIsFlashing(false);
        }

        if (isRunning) {
            clearInterval(intervalRef.current!);
            intervalRef.current = null;
            setIsRunning(false);
            setStartText("Reanudar");
        } else {
            intervalRef.current = setInterval(() => {
            setSeconds(prev => {
                if (prev === 59) {
                    setMinutes(m => m + 1);
                    return 0;
                }
                return prev + 1;
            });
        }, 1000);
            setIsRunning(true);
            setStartText("Detener");
        }
    };

    const handleReset = () => {
        clearInterval(intervalRef.current!);
        intervalRef.current = null;
        setIsRunning(false);
        setStartText("Iniciar");
        setShowReset(false);
        setSeconds(0);
        setMinutes(0);
    };

    return {
        seconds,
        timer,
        startText,
        showReset,
        inclination,
        speed,
        calories,
        handleTimer,
        handleReset
    }
};