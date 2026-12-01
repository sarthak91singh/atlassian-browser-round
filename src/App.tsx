import { useState, useEffect } from "react";
import Tabs from "./components/Tabs";
import { tabs } from "./constants";
import "./index.css";


export function App() {
  

  const selectedTab = new URLSearchParams(window.location.search).get("tab");

  return (
    
      <Tabs tabsData={tabs} selectedTab={selectedTab}/>
    
  );
}

export default App;