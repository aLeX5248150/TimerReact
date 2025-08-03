import { useEffect, useState } from "react";



function Timer() {
  const [time, setTime] = useState(new Date())
  const [isRunning, setIsRunning] = useState(false)

  useEffect(() => {
    if(isRunning) {
      const interval = setInterval(() => {
        setTime(new Date())}, 1000)
      return () => clearInterval(interval)
    }
  }, [isRunning])

  const stopTimer = () => {
    setIsRunning(false)
  }
  const startTimer = () => {
    setIsRunning(true)
  }

  const hours = time.getHours().toString().padStart(2, '0')
  const minutes = time.getMinutes().toString().padStart(2, '0')
  const seconds = time.getSeconds().toString().padStart(2, '0')

  return (
    <div>
      <h1>Время: </h1>
      <p>{hours} : {minutes} : {seconds}</p>
      <button onClick={isRunning ? stopTimer : startTimer}>{isRunning ? 'Остановить' : 'Запустить'}</button>
     
    </div>
  );
}

export default Timer;