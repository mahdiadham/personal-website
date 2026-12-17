import clsx from "clsx";
import "./PortfolioCard.css";

const PortfolioCard = ({ data }) => {
    const { name, shortDescription, technologies, image, link, github, date } = data || {};

    return (
        <div className="min-w-67 max-w-67 xs:min-w-85! xs:max-w-85! h-130 max-xs:min-h-145 px-4 py-6 rounded-2xl flex flex-col justify-start items-start bg-linear-to-bl from-[#151b29] to-[#0b0f19] transition group-[.swiper-slide-active]:hover:-translate-y-2 group-[.swiper-slide-active]:hover:border-teal-700 duration-300 text-white border border-slate-800 relative">
                        <h4 className="text-2xl max-xs:text-xl font-ubuntuMedium capitalize">
                            {name}
                        </h4>
                        <p className="text-sm text-slate-400 capitalize mt-1">
                            {shortDescription}
                        </p>
                        <div className="overflow-hidden rounded-lg my-4 w-full h-50">
                <img loading="lazy" src={image} alt={name || "portfolio"} className="rounded-lg size-full object-fill transition-all duration-300 group-[.swiper-slide-active]:hover:scale-110" />
                        </div>
                        <div className="w-full flex justify-between items-center mb-4">
                            <a href={link || undefined} className={clsx("card-btn max-xs:text-sm", !link && "pointer-events-none opacity-30")}>
                                view project
                            </a>
                            <a href={github || undefined} className={clsx("card-btn max-xs:text-sm", !github && "pointer-events-none opacity-30")}>
                                github repo
                            </a>
                        </div>
                        {technologies?.length &&
                            <div className="flex justify-start items-center flex-wrap mt-1">
                                {technologies?.map(tech =>
                                    <span key={tech} className="bg-teal-800 text-white text-sm font-ubuntuMedium px-2 py-1 rounded-lg mr-2 mb-2">
                                        {tech}
                                    </span>
                                )}
                            </div>
                        }
                        <span className="font-ubuntuMedium text-slate-600 absolute bottom-4 text-sm bg-slate-600/18 rounded-md px-2 py-1">
                            {date}
                        </span>
                    </div>
    );
}

export default PortfolioCard;
