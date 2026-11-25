
import { FaLeaf, FaArrowRight, FaVideo } from 'react-icons/fa'
import hero from './assets/hero.jpg'

function Home() {
    return (
        <section className="relative flex flex-col md:flex-row items-center min-h-[550px] px-6 md:px-12 lg:px-20 py-12 overflow-hidden bg-green-50">

            <div className="bg-green-950 text-white p-8 md:p-12 min-h-[420px] w-full md:w-[50%] lg:w-[45%] relative z-10 rounded-tr-[120px] rounded-br-[100px] shadow-xl flex flex-col justify-center">

                <p className="flex items-center py-3 text-xs md:text-sm gap-3 tracking-widest text-green-300 font-semibold">
                    <FaLeaf className="text-green-400 text-xl" />
                    SUSTAINABLE CONSTRUCTION LASTING IMPACT
                </p>

                <h1 className="text-4xl md:text-5xl font-bold py-4 leading-tight">
                    Build Better.<br />
                    Build <span className="text-green-400">Greener</span>
                </h1>

                <p className="text-sm md:text-base max-w-md py-3 leading-relaxed text-gray-300">
                    EcoBuild delivers innovative high-performance buildings that respect the planet and enhance the way people live and work.
                </p>

                <div className="flex flex-wrap items-center gap-4 py-5">

                    <button className="bg-green-600 text-sm text-white px-6 py-3 rounded-full hover:bg-green-400 hover:text-green-950 transition-all duration-300 flex items-center gap-3 font-medium shadow-md">
                        Explore Our Projects
                        <FaArrowRight />
                    </button>

                    <button className="text-white px-5 py-3 text-sm rounded-full hover:bg-green-800 border border-green-600 flex items-center gap-2 transition-all duration-300">
                        <FaVideo />
                        Watch Our Story
                    </button>

                </div>
            </div>

            <div className="w-full md:w-[60%] mt-8 md:mt-0 md:-ml-16 relative">
                <img
                    className="h-87.5 md:h-112.5 w-full object-cover rounded-[40px] md:rounded-l-none md:rounded-tr-[180px] md:rounded-br-[180px] shadow-2xl"
                    src={hero}
                    alt="hero image"
                />
            </div>

        </section>
    )
}

export default Home
