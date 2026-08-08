import person from "../../photo.PNG";
import "./introduction.css";
import InformationSummary from "./InformationSummary";

const informationSummaryData = [
  { id: 1, title: "Current role", description: "URA Intern" },
  { id: 2, title: "Focus", description: "Full-stack / DBA" },
  { id: 3, title: "Based in", description: "Kampala" },
];

const Introduction = () => {
  return (
    <div
      className="scroll-pop flex max-lg:flex-col-reverse sm:justify-between pt-10 lg:pt-31.5 lg:mb-27.5 max-xl:gap-2 p-2 max-xxl:px-4"
      id="introduction"
    >
      <div className="w-full flex flex-col justify-between max-lg:text-center">
        <div className="pt-13 me-31.5 w-full lg:w-auto transition-all duration-500">
          <p className="text-3xl xxs:text-4xl sm:max-xl:text-5xl xl:text-6xl font-semibold w-full">
            Hello, I'm
            <span className="text-nowrap shrink-0 inline-block w-full">Ekonga Herbert</span>
          </p>
          <p className="text-xs xxs:text-lg lg:text-[18px] my-6">
            A Computer Science student at ISBAT University and an intern at
            <span className="bg-highlight"> Uganda Revenue Authority</span>. I build
            scalable web applications and dependable data systems.
          </p>
          <p className="text-center lg:text-start">
            <a
              className="btn-primary btn btn-xs xxs:btn-lg text-white"
              href="mailto:herbertekonga@gmail.com"
            >
              Get in touch
            </a>
          </p>
        </div>
        <div className="mx-auto lg:mx-0 relative">
          <div className="grid max-xxs:grid-flow-col grid-cols-3 w-fit mt-10 gap-1">
            {informationSummaryData.map((item) => (
              <InformationSummary key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>
      <div className="max-w-134 w-full h-full max-lg:mx-auto aspect-[536/636] relative">
        <img
          className="shadow-2xl shadow-gray-200 w-full h-full absolute bottom-0 object-cover object-[58%_center] bg-white rounded-3xl"
          src={person}
          alt="Ekonga Herbert"
        />
      </div>
    </div>
  );
};

export default Introduction;
