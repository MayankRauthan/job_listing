import { useState } from "react";
import Cards from "./components/Cards";
import { useEffect } from "react";
function App() {
  const[jobs,setJobs]=useState([])

    useEffect(()=>{fetch("/Jobs_data/jobs.json").
      then((response) => {
        return response.json()})
      .then((json) => {
        console.log(json)
        setJobs(json.jobs)}
    )},[])
  const cards= jobs.map((item,key) => {
    return <Cards key={key} title={item.title} content={item.description} company={item.company} salary={item.salary} location={item.location}/>
  })
  return (
    <div className="flex flex-col ">
      {cards}
    </div>
  )
}
export default App;