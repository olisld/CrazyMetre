import { useEffect } from "react";

function useDebugConsoleLog(variable, name = "Debug") {
  useEffect(() => {
    console.log(`${name}:`, variable);
  }, [variable]);
}

export default useDebugConsoleLog;