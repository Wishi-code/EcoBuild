import {FaLeaf,FaArrowRight, FaVideo} from 'react-icons/fa'
import hero from './assets/hero.jpg'

 function Home() {
    return (
<section className="flex ">
    <div className="bg-green-950 text-white p-12 h-96  flex flex-col max-w-md">
        <p className="  flex py-2 text-sm "><FaLeaf/> SUSTAINABLE CONSTRUCTION LASTING IMPACT</p>
        <h1 className="text-2xl py-2 text-white font-semibold">Build Better.<br/>
        Build <span className="text-green-400">Greener</span></h1>
        <p className="text-sm max-w-md  py-2" >EcoBuild delivers innovative high-performance buildings that respect the planet and enhance the way people live and work.</p>
        <div className="py-2 flex  gap-0"><button className="bg-green-700 text-sm  text-white px-4 py-2 rounded-2xl hover:bg-green-100">Explore Our Projects <FaArrowRight /></button></div>
        <button className=" text-white px-4 py-2 text-sm rounded-2xl hover:bg-green-600 border flex gap-2"><FaVideo />Watch Our Story </button> 
    </div>
    <div className="flex-1  w-full h-full">
        <img src={hero} alt="eco" className=" object-cover w-full  "/>
    </div>
</section>
    )
 }
 export default Home