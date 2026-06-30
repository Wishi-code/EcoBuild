import {FaLeaf,FaTree, FaWater,FaLocationArrow, FaRecycle} from 'react-icons/fa'
import house2 from './assets/house2.jpg'
import house3 from './assets/house3.jpg'
import house4 from './assets/house4.jpg'
import house5 from './assets/house5.jpg'
function Projects() {

    const projects = [
        {
            icon: <FaLeaf />,
            number: "120+",
            title:"Projects Completed",
            description:"Across residential, commercial and institutional sectors"
        },
        {
            icon:<FaTree/>,
            number:"3.2M+",
            title:"Sq. Built Green",
            description:" Sustainable and high performance"

        },
        {
            icon:<FaWater/>,
            number:"45%",
            title:"Average Energy Savings",
            description:"Comapred to convectional savings"
        },
        {
            icon:<FaRecycle/>,
            number: "6800+",
            title:"Tons of CO2 Saved",
            description:"Equivalent to removing thousands of  cars off the road"
            
        }
    
    
    ]
    const featuredProjects = [
        {
            image: house2,
            title:"Green Haven Residence",
            location:"California, USA",
            button:<button className="bg-green-800 text-white absolute py-2 px-4 rounded hover:bg-green-900">Commercial</button>
            
        },{
            image: house3,
            title:"EcoSphere Apartments",
            location:"Seattle, USA",
            button:<button className="bg-green-800 text-white absolute py-2 px-4 rounded hover:bg-green-900">Mixed Use</button>
        },{
            image: house4,
            title:"Solaris Community Center",
            location:"Austin, USA",
            button:<button className="bg-green-800 text-white absolute tran py-2 px-4 rounded hover:bg-green-900">Education</button>
        },{
            image: house5,
            title:"GreenTech Office Complex",
            location:"San Francisco, USA",
            button:<button className="bg-green-800 absolute  text-white py-2 px-4 rounded hover:bg-green-900">Residential</button>
        }]

    return (
        <section>
        <div className="bg-gray-100 flex gap-4">
            <div className="flex max-w-sm flex-col">
                <h2 className="text-md flex gap-2 text-green-800 font-medium"><FaLeaf /> MEASURING IMPACT</h2>
                <h2 className="text-2xl font-bold text-black">Better Buildings<br/> Stronger Planet</h2>
                <p className="text-gray-600 ">Discover how our innovative solutions are making a difference for the environment and your bottom line.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4">
                
                {projects.map((project, index) => (
                    <div key={index} className="flex flex-col w-52  border border-green-200 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 p-2 text-2xl items-center  gap-2">
                        <h3 className="rounded-full text-green-800 text-lg bg-gray-200 p-4">{project.icon}</h3>
                        <p className="text-2xl font-semibold text-green-950">{project.number}</p>
                        <p className="text-sm font-medium text-black">{project.title}</p>
                        <p className="text-gray-600 text-sm max-w-sm ">{project.description}</p>
                    </div>
                ))}
            </div>
        </div>
        <div className="p-4">
            <h3 className="flex gap-2 text-green-800 font-medium"><FaLeaf />FEATURED PROJECTS</h3>
            <h3 className="text-lg font-semibold ">Spaces That Inspire Change</h3>
        </div>
        <div className="flex  py-8 ">
            {featuredProjects.map((featuredProject, index) => (
                <div key={index} className=" shadow-lg  rounded-lg p-4 m-2 flex flex-col gap-2 ">
                    <div className="">
                        <img src={featuredProject.image} alt={featuredProject.title} className="h-48  relative  rounded-lg shadow-md" />
                        {/* <h1 className=" ">{featuredProject.button}</h1> */}
                        <div className="flex flex-col justify-center">
                            <h4 className="text-xl font-bold text-black">{featuredProject   .title}</h4>
                            <p className="text-green-800 flex items-center gap-2"><FaLocationArrow /> {featuredProject.location}</p>
                        </div>
                    </div>
                </div>
            ))}
        </div>


        </section>

    )
}
export default Projects
