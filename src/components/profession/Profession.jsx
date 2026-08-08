import Roles from "./Roles";

const rolesData = [
  {
    id: 1,
    title: "Data Analysis",
    description:
      "I turn raw information into clear, useful insights, helping people make better decisions from their data.",
  },
  {
    id: 2,
    title: "Full-Stack Development",
    description:
      "I build responsive, scalable web applications with clean interfaces and reliable functionality.",
  },
  {
    id: 3,
    title: "Database Administration",
    description:
      "I design and manage structured, efficient databases that keep applications secure, organized, and ready to grow.",
  },
];

const Profession = () => {
  return (
    <div
      className="scroll-pop content grid md:grid-cols-2 max-xxl:px-4 xxl:px-2 py-10 md:py-15 lg:py-37.5"
      id="services"
    >
      <div className="flex flex-col justify-between h-fit md:pe-8 lg:pe-35.75 max-md:text-center my-auto">
        <p className="section-title max-md:text-center">How I can help</p>
        <div className="mt-6 text-[14px]">
          <p className="text-xs sm:text-lg font-normal text-gray-400 mb-4">
            I am growing my expertise at the intersection of full-stack development,
            data, and database systems.
          </p>
          <p className="text-xs sm:text-lg font-normal text-gray-400">
            My goal is to build practical technology that is efficient, scalable,
            and easy for people to use.
          </p>
        </div>
        <a
          href="#contact"
          className="mt-5 md:mt-12.5 btn btn-primary text-white w-fit md:py-3 md:px-6 text-[12px] sm:text-[16px] font-semibold max-md:mx-auto max-md:mb-5"
        >
          Let's connect
        </a>
      </div>
      <div className="">
        {rolesData.map((role, index) => (
          <Roles role={role} key={index} />
        ))}
      </div>
    </div>
  );
};

export default Profession;
