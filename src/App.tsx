import "./styles/index.css"
import "./styles/googleAuth.css"

import { useEffect, lazy } from "react";

const GoogleAuthContainer = lazy(() => import("./components/googleOauth"))

export function App() {

  useEffect(() =>{
    document.title = 'karina'
  }, [])

  return (
    <>
      <GoogleAuthContainer/>
    </>
  );
}

export default App;
