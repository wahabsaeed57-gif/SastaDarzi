import React from "react";

const Appointement = () => {
  return (
    <section className="py-26 px-6 lg:px-26 bg-[#0C0909]">
      <div className="text-center mb-16  mx-auto">
        <h1 className="text-2xl text-[#D9BD45] md:text-5xl font-bold mb-6">
          Book An Appointment
        </h1>
      </div>
      <form className="max-w-4xl mx-auto">
        <div className="grid md:grid-cols-2 gap-2">
          <input
            type="text"
            placeholder="Name"
            className="w-full border  border-primary-100 hover:border-[#4B401B] text-[#828282]  rounded-lg px-4 py-3 bg-transparent text-white outline-none focus:border-[#D9BD45]"
            required
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full border  border-primary-100 hover:border-[#4B401B] text-[#828282]  rounded-lg px-4 py-3 bg-transparent text-white outline-none focus:border-[#D9BD45]"
            required
          />

          <input
            type="tel"
            placeholder="Phone"
            className="w-full border   border-primary-100 hover:border-[#4B401B] text-[#828282]   rounded-lg px-4 py-3 bg-transparent text-white outline-none focus:border-[#D9BD45]"
            required
          />

          <input
            type="text"
            placeholder="Address"
            className="w-full border  border-primary-100 hover:border-[#4B401B] text-[#828282]  rounded-lg px-4 py-3 bg-transparent text-white outline-none focus:border-[#D9BD45]"
            required
          />

          <select required className="w-full border  border-primary-100 hover:[#4B401B] text-[#828282] rounded-lg px-4 py-3 bg-transparent text-white outline-none">
            <option className="text-black">Want to Stitch</option>
            <option className="text-black">Shirt</option>
            <option className="text-black">Kurti</option>
            
          </select>

          <input
            type="text"
            placeholder="Neckline"
            className="w-full border tezt-[#828282] border-primary-100 hover:border-[#4B401B] rounded-lg px-4 py-3 bg-transparent text-white outline-none"
            required
          />

          <input
            type="text"
            placeholder="Sleeves"
            className="w-full border  border-primary-100 hover:border-[#4B401B] text-[#828282]  rounded-lg px-4 py-3 bg-transparent text-white outline-none"
            required
          />

          <input
            type="text"
            placeholder="Silhouettes"
            className="w-full border  border-primary-100 hover:border-[#4B401B] text-[#828282]  rounded-lg px-4 py-3 bg-transparent text-white outline-none"
            required
          />

          <input
            type="date"
            className="w-full border  border-primary-100 hover:border-[#4B401B] text-[#828282]  rounded-lg px-4 py-3 bg-transparent text-white outline-none"
            required
          />

          <input
            type="time"
            className="w-full border  border-primary-100 hover:border-[#4B401B] text-[#828282]   rounded-lg px-4 py-3 bg-transparent text-white outline-none"
            required
          />

          <textarea
            placeholder="Notes for Tailor"
            rows="4"
            className="md:col-span-2 w-full border  border-primary-100 hover:border-[#4B401B] text-[#828282]  rounded-lg px-4 py-3 bg-transparent text-white outline-none"
            required
          ></textarea>
        </div>

        <div className="flex justify-center mt-3">
          <button className="bg-[#B89635] text-white px-9 py-3 rounded-lg text-[#828282]   cursor-pointer hover:bg-[#a8842f] transition">
            Submit
          </button>
        </div>
      </form>
    </section>
  );
};

export default Appointement;
