import { core } from "../../../utlies/utilie";
import { ArrowRight } from "lucide-react";

const CoreServices = () => {
  return (
    <section className="bg-black py-16 px-7 lg:px-16">
      <h2 className="text-center text-4xl md:text-4xl font-bold text-[#e6c16a] mb-14">
        Our Core Services
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {core.map((item, index) => (
          <div
            key={index}
            className="bg-[#2a2520] rounded-xl overflow-hidden  transition duration-300"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-48 object-cover"
            />

            <div className="p-6">
              <h3 className="text-xl font-semibold text-[#e6c16a] mb-2">
                {item.title}
              </h3>

              <p className="text-white text-lg mb-4">{item.des}</p>

              <button className="text-[#e6c16a]  transition tansform duration hover:-translate-y-2  cursor-pointer text-sm font-medium flex items-center mt-10 gap-1 hover:gap-2 transition-all">
                Find Out More <ArrowRight />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CoreServices;
