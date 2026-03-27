
import appsData from "../../../public/data.json";
import { useState } from "react";
import { useParams } from "react-router";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

const Details = () => {
  const { id } = useParams();
  const app = appsData.find(a => a.id === +id);
  const [installed, setInstalled] = useState(false);

  if(!app) return <p>App not found</p>;

  const handleInstall = () => {
    setInstalled(true);
    
    const installedApps = JSON.parse(localStorage.getItem("installedApps") || "[]");
    localStorage.setItem("installedApps", JSON.stringify([...installedApps, app]));
    alert("App Installed Successfully");
  }

  return (
    <div className="flex flex-col  p-4 gap-4">
      <div className="flex gap-10 items-center">
      <img  src={app.image} alt={app.title} className="w-64 h-64   rounded-2xl"/>
      <div className="flex-1">
        <h1 className="text-3xl font-bold">{app.title}</h1>
        <p className="mt-2">Downloads: {app.downloads}</p>
        <p className="mt-2">Reviews: {app.reviews}</p>
        <p className="mt-2">Rating: {app.ratingAvg}</p>
        <button 
          className={`mt-2 px-4 py-2 rounded ${installed?"bg-gray-400":"bg-blue-500 text-white"}`} 
          onClick={handleInstall} 
          disabled={installed}
        >
          {installed?"Installed":"Install"}
        </button>

       
      </div>
    </div>
    <div>
         <h2 className="mt-4 font-bold">Ratings Chart</h2>
         <ResponsiveContainer width="100%" height={200}>
          <BarChart data={app.ratings}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="count" fill="#8884d8" />
          </BarChart>
        </ResponsiveContainer>
         
       

        <h2 className="mt-4 font-bold">Description</h2>
        <p>{app.description}</p>
       </div>
    </div>
  )
}

export default Details;