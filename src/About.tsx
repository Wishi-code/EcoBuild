import {
  FaLeaf,
  FaArrowRight,
  FaPen,
  FaStar,
  FaBuilding,
} from "react-icons/fa";

function About() {
  const steps = [
    {
      icon: <FaLeaf />,
      number: "01",
      title: "Discover",
      description: "We listen and align with your goals.",
    },
    {
      icon: <FaPen />,
      number: "02",
      title: "Design",
      description: "We shape sustainable design solutions.",
    },
    {
      icon: <FaStar />,
      number: "03",
      title: "Build",
      description: "We use eco-friendly materials and methods.",
    },
    {
      icon: <FaBuilding />,
      number: "04",
      title: "Deliver",
      description: "We keep projects on time and on budget.",
    },
    {
      icon: <FaBuilding />,
      number: "05",
      title: "Maintain",
      description: "We support sustainable building management.",
    },
  ];

  return (
    <section className="px-4 flex  py-8">
      <div className="rounded-3xl bg-green-900 p-8 text-white">
        <h2 className="flex items-center gap-2 text-md py-2">
          <FaLeaf className="text-green-400 text-2xl" /> OUR PROCESS
        </h2>
        <h3 className="text-lg font-semibold">
          Purposeful Process <br /> Positive Impact.
        </h3>
        <p className="max-w-sm py-2 text-sm">
          We partner with you every step of the way to ensure your vision is
          sustainable and achievable.
        </p>
        <button className="mt-2 flex items-center gap-2 rounded-2xl bg-green-400 p-2 text-sm text-white hover:bg-green-500">
          Work With Us <FaArrowRight />
        </button>
      </div>

      <div className="mt-6 grid gap-4  md:grid-cols-2  lg:grid-cols-5">
        {steps.map((step) => (
          <div
            key={step.number}
            className=" bg-white text-center  "
          >
            <div className="mb-3 flex h-15 w-15  justify-center rounded-full bg-green-900  text-2xl   border-2 border-gray-400">
              {step.icon}
            </div>
            <p className="text-xs font-semibold tracking-widest text-green-700">
              {step.number}
            </p>
            <h4 className="mt-1 text-lg font-semibold  text-green-950">
              {step.title}
            </h4>
            <p className="mt-2 text-sm text-green-900">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default About;
