
import { useState } from "react";
import appsData from "../public/data.json";
import { useNavigate } from "react-router";


const App = () => {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const filteredApps = appsData.filter(app =>
    app.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">All Apps</h1>
      <div className="flex justify-between mb-4">
        <p>Total Apps: {filteredApps.length}</p>
        <input 
          type="text" 
          placeholder="Search apps..." 
          value={search} 
          onChange={(e)=>setSearch(e.target.value)}
          className="border p-1 rounded"
        />
      </div>
      {filteredApps.length === 0 ? (
        <p>No App Found</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {filteredApps.map(app => (
            <div key={app.id} className="border p-4 rounded cursor-pointer hover:shadow-lg"
                 onClick={()=>navigate(`/app/${app.id}`)}
            >
              <div className=" flex justify-center ">
                <img src={app.image} alt={app.title} className="w-64 h-64 object-cover rounded-3xl mb-2"/>
              </div>
              <h3 className="font-bold">{app.title}</h3>
              <p>Downloads: {app.downloads}</p>
              <p>Rating: {app.ratingAvg}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default App;