import { FaLeaf } from "react-icons/fa"
 function Nav(){
    return(   
        <header className="bg-green-100 flex h-24 p-8 gap-8 ">

            <div className=" px-8">
                
                <h1 className="text-sm font-semibold text-green-950">EcoBuild</h1>
                <p className="text-green-900 text-sm ">Building a Greener Tomorrow</p>
            </div>
      <ul className="flex gap-4 text-black hover:text-green-700">
        <li><a href="/">Home</a></li>
        <li><a href="/about">About</a></li>
        <li> <a href="/services">Services</a></li>
        <li> <a href="/Projects">Projects</a></li>
        <li> <a href="/Sustainability">Sustainability</a></li>
        <li><a href="/Resources">Resources</a></li>
        <li><a href="/contact">Contact</a></li>
      </ul>
      <button className="bg-green-900 flex gap-2 text-white px-4 rounded-2xl hover:bg-green-600">Get A Quote <FaLeaf className="p-2  text-3xl" /></button>
      </header>
    )
 }
export default Nav