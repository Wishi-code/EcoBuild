import { FaLeaf } from "react-icons/fa";
import { FaBuilding } from "react-icons/fa";
import { FaWater } from "react-icons/fa";
import { FaRecycle } from "react-icons/fa";
import { FaHome } from "react-icons/fa";
import { FaBolt } from "react-icons/fa"
import {FaArrowRight} from "react-icons/fa"

function Services() {
  const services = [
    {
      icon: <FaLeaf />,
      title: "Sustainable Design",
      description:
        "We create eco-friendly designs that minimize environmental impact and maximize energy efficiency.",
    },
    {
      icon: <FaBolt />,
      title: "Energy Efficiency",
      description:
        "We implement energy-efficient solutions to reduce energy consumption and lower utility costs.",
    },
    {
      icon: <FaBuilding />,
      title: "Green Building Design",
      description:
        "We use sustainable and recycled materials to reduce the carbon footprint of our projects.",
    },
    {
      icon: <FaWater />,
      title: "Water Conservation",
      description:
        "We implement water-saving technologies and strategies to reduce water usage in our projects.",
    },
    {
      icon: <FaRecycle />,
      title: "Waste Reduction",
      description:
        "We implement waste reduction strategies to minimize the environmental impact of our projects.",
    },
    {
      icon: <FaHome />,
      title: "Indoor Air Quality",
      description:
        "We focus on improving indoor air quality through sustainable materials and ventilation systems.",
    },
  ];

  const certifications = [
    { title: "LEED", label: "Certified", description: "LEED Certified" },
    { title: "LEED", label: "Silver", description: "LEED Silver" },
    { title: "LEED", label: "Gold", description: "LEED Gold" },
    { title: "LEED", label: "Platinum", description: "LEED Platinum" },
    { title: "WELL", label: "Certified", description: "WELL Certified" },
  ];
 
  
  return (
    <section className="pb-4">
      <div className="flex gap-24  p-4">
    
        <div>
          <p className="text-sm p-4 flex gap-2  text-green-700">
            <FaLeaf className="text-green-500" /> SUSTAINABLE SOLUTIONS
          </p>
          <h3 className="text-xl px-4 font-semibold">
            Built with Purpose. <br /> powered by
            <span className="text-shadow-green-400">Nature</span>
          </h3>
        </div>
        <div>
          <p className="text-sm max-w-md">
            
            We provide comprehensive sustainable solutions for a greener future,
            integrating eco-friendly practices into every aspect of our work.
          </p>
        </div>
      </div>
      <div className="flex  gap-4 p-4 sm:grid-cols-2 lg:grid-cols-3">
        
        {services.map((service, index) => (
          <div key={index} className="flex flex-col items-center text-center justify-center gap-4 p-4 border border-green-200 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-2xl text-green-900">
              {service.icon}
            </div>
            <h2 className="text-lg font-semibold">{service.title}</h2>
            <p className="text-sm text-">{service.description}</p>
          </div>
        ))}
        </div>
      <div className="flex  bg-green-900 ">
        <div className="rounded-2xl p-8 text-white">
            <h2 className="text-sm py-2 flex gap-2 ">< FaLeaf className="text-green-500" /> CERTIFIED COMMITMENT</h2>
            <h2 className="text-xl font-semibold">LEED Certifications <br/>You Can Trust</h2>
            <p className="text-sm py-2  max-w-md">
              EcoBuild is proud to hold LEED certifications, demonstrating our commitment to sustainable building practices.
            </p>
            <button className="rounded-full bg-green-400 text-white text-sm font-medium py-2 px-4 hover:bg-green-500 transition-colors duration-300 flex items-center gap-2">
              Learn More About LEED <FaArrowRight />
            </button>
        </div>
        <div className="flex gap-4   py-8 sm:grid-cols-2">
        
          {certifications.map((certification, index) => (
            <div
             
            >
              <div key={index}
              className="   justify-center  rounded-full w-28 h-28 border-2 border-green-900 bg-white p-4 text-center text-green-800 shadow-lg ">
              <h3 className="text-lg font-bold flex-col ">
                {certification.title} <span className=" text-sm text-green-600">{certification.label}</span>
              </h3>
              </div>
              <p className="text-sm max-w-sm text-center p-2 text-white font-semibold">{certification.description}</p>
            </div>
                    
          ))}
        </div>
      </div>
    </section>
  );
}
export default Services;
