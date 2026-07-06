import React from "react";
import { experiences } from "../../constants"; // Import your data

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-24 pb-24 px-4 md:px-10 lg:px-20 font-sans bg-skills-gradient clip-path-custom-2"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">EXPERIENCE</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          A collection of my work experience and the roles I have taken in
          various organizations
        </p>
      </div>

      {/* Experience Timeline */}
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-1/2 top-0 -translate-x-1/2 w-1 bg-white h-full"></div>

        {/* Experience Entries */}
        {experiences.map((experience, index) => (
          <div
            key={experience.id}
            className="relative mb-16 grid gap-6 sm:grid-cols-12 items-start"
          >
            {/* Timeline Circle */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 bg-gray-400 border-4 border-[#8245ec] w-12 h-12 sm:w-16 sm:h-16 rounded-full flex justify-center items-center z-10">
              <img
                src={experience.img}
                alt={experience.company}
                className="w-full h-full object-cover rounded-full"
              />
            </div>

            {/* Content Section */}
            <div
              className={`w-full sm:col-span-5 p-4 sm:p-8 rounded-2xl border border-white bg-gray-900 backdrop-blur-md shadow-[0_0_20px_1px_rgba(130,69,236,0.3)] transform transition-transform duration-300 hover:scale-105 ${
                index % 2 === 0
                  ? "sm:col-start-8 sm:justify-self-start"
                  : "sm:col-start-1 sm:justify-self-end"
              }`}
            >
              {/* Flex container for image and text */}
              <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:space-x-6">
                {/* Company Logo/Image */}
                <div className="w-16 h-16 bg-white rounded-md overflow-hidden shrink-0">
                  <img
                    src={experience.img}
                    alt={experience.company}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Role, Company Name, and Date */}
                <div className="flex flex-col justify-between w-full">
                  <div>
                    <h4 className="text-[14px] sm:text-xl font-semibold text-white">
                      {experience.role}
                    </h4>
                    <h5 className="text-sm sm:text-sm text-gray-300">
                      {experience.company}
                    </h5>
                  </div>
                  {/* Date at the bottom */}
                  <p className="text-[12px] text-gray-500 mt-2">{experience.date}</p>
                </div>
              </div>

              <p className="mt-4 text-[10px] text-gray-400">{experience.desc}</p>
              <div className="mt-4">
                <h5 className="font-medium text-[12px] text-white">Skills:</h5>
                <ul className="flex flex-wrap mt-2">
                  {experience.skills.map((skill, index) => (
                    <li
                      key={index}
                      className="bg-[#8245ec] text-gray-300 px-4 py-1 text-[8px] sm:text-sm rounded-lg mr-2 mb-2 border border-gray-400"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
