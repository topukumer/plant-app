import React, { useState } from "react";

const faqData = [
  {
    question: "How do I care for my plants?",
    answer:
      "Each plant has specific care instructions. Check the plant details in our app for watering, sunlight, and soil requirements.",
  },
  {
    question: "Can I track multiple plants at once?",
    answer:
      "Yes! You can add all your plants to your collection and monitor their growth, watering schedule, and health in one place.",
  },
  {
    question: "Do you provide plant delivery?",
    answer:
      "Currently, our app focuses on plant care guidance. We may introduce delivery services in the future.",
  },
  {
    question: "Is GreenLeaf free to use?",
    answer:
      "Yes! GreenLeaf is free to download and use. Some premium features may be added later.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="container mx-auto px-6 py-16 overflow-hidden" id="FAQ">
      <h1 className="text-3xl md:text-4xl font-bold text-green-700 text-center mb-12">
        Frequently Asked Questions
      </h1>

      <div className="space-y-4 max-w-3xl mx-auto">
  {faqData.map((item, index) => (
    <div key={index} className="border border-green-200 rounded-xl overflow-hidden">
      <button
        className="w-full text-left px-6 py-4 bg-green-50 flex justify-between items-center focus:outline-none"
        onClick={() => toggleFAQ(index)}
      >
        <span className="font-medium text-green-700">{item.question}</span>
        <span className="text-green-500">
          {openIndex === index ? "-" : "+"}
        </span>
      </button>

      <div
        className={`overflow-hidden transition-[max-height] duration-500 ease-in-out ${
          openIndex === index ? "max-h-96" : "max-h-0"
        } px-6 bg-white text-gray-700`}
      >
        <p className="py-4">{item.answer}</p>
      </div>
    </div>
  ))}
</div>

    </div>
  );
};

export default FAQ;
