import person from "../../photo.PNG";

const Profile = () => {
  return (
    <section className="scroll-pop relative z-10 mx-4 -bottom-16 mb-8 lg:-bottom-24 lg:mb-12" id="profile">
      <div className="content overflow-hidden rounded-[2rem] bg-[#10243c] shadow-2xl shadow-slate-900/20">
        <div className="grid items-stretch lg:grid-cols-[.9fr_1.1fr]">
          <div className="relative min-h-[360px] overflow-hidden sm:min-h-[480px]">
            <img
              className="absolute inset-0 h-full w-full object-cover object-[58%_center]"
              src={person}
              alt="Developer presenting work on a laptop"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#10243c]/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-white sm:bottom-8 sm:left-8 sm:right-8">
              <span className="rounded-full border border-white/40 bg-white/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] backdrop-blur-sm">
                About me
              </span>
              <span className="text-right text-sm font-medium">Kampala, Uganda</span>
            </div>
          </div>

          <div className="relative px-6 py-12 text-white sm:px-10 sm:py-16 lg:px-16 lg:py-20">
            <span className="mb-6 block h-px w-16 bg-[#d9ff74]" />
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-[#d9ff74]">
              Building with purpose
            </p>
            <h2 className="max-w-xl text-3xl font-semibold leading-tight sm:text-4xl xl:text-5xl">
              A curious builder of scalable applications and efficient data systems.
            </h2>
            <div className="mt-7 max-w-xl space-y-4 text-base leading-7 text-slate-300 sm:text-lg">
              <p>
                I am Herbert, a Computer Science student at ISBAT University with a
                strong passion for full-stack development and database administration.
              </p>
              <p>
                Currently interning at Uganda Revenue Authority, I am building my
                technical expertise through practical problem-solving, continuous
                learning, and meaningful digital work.
              </p>
            </div>
            <a
              className="mt-9 inline-flex items-center rounded-full bg-[#d9ff74] px-6 py-3 text-sm font-semibold text-[#10243c] hover:bg-white"
              href="#services"
            >
              Explore my skills <span className="ml-3 text-lg leading-none">-&gt;</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Profile;
