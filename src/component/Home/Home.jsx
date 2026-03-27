import { useNavigate } from "react-router";
import appsData from "../../../public/data.json";
import Hero from "../../../src/assets/hero.png"


const Home = () => {
  const navigate = useNavigate();
  const topApps = appsData.slice(0, 8);

  return (
    <div>
      
      <section className="text-center py-16 bg-base-200">
        <h1 className="text-5xl font-bold mb-4 w-3/14 mx-auto">We Build <span className="bg-gradient-to-r from-[#632EE3] text-transparent to-[#9F62F2] bg-clip-text">Productive </span>Apps</h1>
       
        <p className="mb-6 w-5/12 mx-auto">At HERO.IO we craft innovative apps designed to make everyday life simpler, smarter, and more exciting.Our goal is to turn your ideas into digital experiences that truly make an impact</p>
        <div className="flex justify-center gap-4">
          <a href="#" className="outline-green-400 outline hover:bg-green-500 hover:text-white text-black px-4 py-2 rounded"> Google pay</a>
          <a href="#" className=" outline-blue-400 outline hover:bg-blue-500 hover:text-white text-black px-4 py-2 rounded">App Store</a>
        </div>
       <div className="flex justify-center mt-10">
         <img src={Hero} alt="" />
       </div>
       <div className="w-full h-96 bg-linear-to-r from-[#632EE3] to-[#9F62F2]">
        <div>
            <h2 className="text-6xl pt-20 text-white font-sans ">
                Trusted by Millions, Built for You
            </h2>
        </div>
        <div className=" justify-center gap-20 items-center mt-10 font-stretch-100% text-white grid-cols-1 grid md:grid-cols-3  w-[700px] mx-auto">
            <div className="">
            <p className="text-sm font-light">Total Downloads</p>
            <h2 className="font-bold text-4xl mt-2">29.6M</h2>
            <p className="text-sm mt-2 font-light">21% more than last month</p>
        </div>
            <div className="">
            <p className="text-sm font-light">Total Reviews</p>
            <h2 className="font-bold text-4xl mt-2">906K</h2>
            <p className="text-sm mt-2 font-light">46% more than last month</p>
        </div>
            <div className="">
            <p className="text-sm font-light">Active Apps</p>
            <h2 className="font-bold text-4xl mt-2">132+</h2>
            <p className="text-sm mt-2 font-light">31 more will Launch</p>
        </div>
           
        </div>
       </div>
      </section>

      {/* Top Apps */}
      <section className="w-9/12  mx-auto py-8 px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10  ">
        {topApps.map(app => (
          <div 
            key={app.id} 
            className=" p-4 rounded cursor-pointer hover:shadow-lg bg-blue-200"
            onClick={()=>navigate(`/app/${app.id}`)}
          >
            <div className="bg-blue-50 rounded-xl p-3">
              <div className="flex justify-center p-5">
                <img src={app.image} alt={app.title} className="w-64 h-64 object-cover rounded-3xl mb-2"/>
            </div>
            <h3 className="font-bold">{app.title}</h3>
            <p>Downloads: {app.downloads}</p>
            <p>Rating: {app.ratingAvg}</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  )
}

export default Home;