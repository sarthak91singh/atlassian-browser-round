import TabContent from "./TabContent";

function TabHeader ({title, isSelected, tabKey}) {
  const handleTabHeaderClick = (tabKey) => {
    
    
    let url = new URL(window.location.href);

    url.searchParams.set("tab", tabKey);

    window.location.replace(url);
  }

  return (
    <>
      <div className={`${isSelected ? "selected" : ""} tab-title`} onClick={() => handleTabHeaderClick(tabKey)}>{title}</div>
    </>
  )
}

export function Tabs({tabsData, selectedTab}) {
  return (
    <div className="tab-container">
      <div className="tab-header">
        {
          Object.keys(tabsData).map(tabKey => {
            return <TabHeader key={tabKey} title={tabsData[tabKey].title} isSelected={selectedTab === tabKey} tabKey={tabKey}/>
          })
    }
      </div>
      
      <TabContent content={tabsData[selectedTab].content}/>
    </div>
  )
    
  ;
}

export default Tabs;