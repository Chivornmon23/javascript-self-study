export function formatDuration(ms) {
    const totalTenths = Math.floor(ms / 100);
    const tenths = totalTenths % 10;
    const totalSeconds = Math.floor(totalTenths / 10);
    const seconds = totalSeconds % 60;
    const minutes = Math.floor(totalSeconds / 60);

    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}.${tenths}`;
}

export function createStopwatch(){
    let startTime = null;
    let elapsedBeforePause = 0;
    let intervalId = null;

    function getElapsedMs(){
        if(startTime === null) return elapsedBeforePause;
        return elapsedBeforePause + (Date.now() - startTime);
    }

    return {
        start(onTick, tickMs = 100){
            if (intervalId !== null) return;
            startTime = Date.now();

            intervalId = setInterval(() => {
                if(onTick) onTick(getElapsedMs);
            }, tickMs);
        },
        pause(){
            if(intervalId === null) return;
            elapsedBeforePause = getElapsedMs();
            startTime = null;
            clearInterval(intervalId);
            intervalId = null;
        }, 
        reset(){
            clearInterval(intervalId);
            intervalId = null;
            startTime = null;
            elapsedBeforePause = 0;
        },
        getElapsedMs,
    };
}