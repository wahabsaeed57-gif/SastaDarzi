import { faqs } from "../../../utlies/utilie";
import { ChevronDown } from "lucide-react";
import React, { useState } from "react";

const Question = () => {
  const [open, setOpen] = useState(null);
  const toggle = (i) => {
    setOpen(open === i ? null : i);
  };
  return (
    <div className="bg-gray-100 py-16 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
        <div>
          <h2 className="text-4xl font-semibold mb-3">You Ask, We Answer</h2>

          <p className="text-gray-700 relative left-60 mb-4">Got questions?</p>

          <p className="text-gray-700 leading-relaxed">
            We got answers! Whether you’re curious about ladies tailor <br />
            lahore about how to get your perfect stitch or wondering if we ship{" "}
            <br />
            worldwide, we’ve got you covered .Check out the Faqs
          </p>
        </div>

        <div>
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-yellow-600/60 py-6">
              <button
                onClick={() => toggle(i)}
                className={`flex w-full justify-between text-left cursor-pointer text-lg transition ${
                  open === i ? "text-yellow-600" : "text-gray-800"
                }`}
              >
                {faq.q}

                <ChevronDown
                  className={`transition-transform cursor-pointer  duration-300 ${
                    open === i ? "rotate-180 text-yellow-600" : ""
                  }`}
                />
              </button>

              {open === i && (
                <p className="mt-4 text-gray-600 leading-relaxed">{faq.a}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Question;
