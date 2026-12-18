import { useState, useEffect } from "react";
import ProgressBar from "./components/ProgressBar";

const App = () => {
  const [value, setValue] = useState(0);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setValue((prev) => prev + 1);
      // console.log(value);
    }, 200);

    return () => clearInterval(timer);
  }, []);

  return (
    <>
     <div className="app">
        <span>progress Bar</span>
        <ProgressBar value={value} onComplete={() => setSuccess(true)} />
        <span>{success ? "Completed!" : "Loading..."}</span>
      </div>
    </>
  );
};

export default App;
