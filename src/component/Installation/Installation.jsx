import { useEffect, useState } from "react";
import NotFound from "../../../src/assets/App-Error.png"


const Installation = () => {
  const [apps, setApps] = useState([]);

  useEffect(()=>{
    const installed = JSON.parse(localStorage.getItem("installedApps") || "[]");
    setApps(installed);
  }, []);

  const handleUninstall = (id)=>{
    const updated = apps.filter(a=>a.id !== id);
    setApps(updated);
    localStorage.setItem("installedApps", JSON.stringify(updated));
    alert("App Uninstalled Successfully");
  }

  if(apps.length===0) return <div className="flex justify-center items-center mt-20"> <img  src={NotFound}  /></div>;

  return (
    <div className="">
      {apps.map(app=>(
        <div key={app.id} className="border p-2 rounded flex justify-between items-center">
          <img src={app.image} alt={app.title} className="w-12 h-12  mb-2"/>
          <h3 className="font-bold">{app.title}</h3>
          <button className="mt-2 bg-red-500 text-white px-3 py-1 rounded"
                  onClick={()=>handleUninstall(app.id)}
          >Uninstall</button>
        </div>
      ))}
    </div>
  )
}

export default Installation;