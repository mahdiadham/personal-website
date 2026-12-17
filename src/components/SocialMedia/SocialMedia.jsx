import { useState, Activity } from "react";
import { copyright } from "@/data/data.json";
import { CiLinkedin } from "react-icons/ci";
import { TbBrandGithubFilled } from "react-icons/tb";
import { FaInstagram } from "react-icons/fa";

const SocialMedia = () => {
    const [iconsMap, setIconsMap] = useState({
        CiLinkedin: CiLinkedin,
        TbBrandGithubFilled: TbBrandGithubFilled,
        FaInstagram: FaInstagram
    });

    return (
        <Activity mode={copyright?.socialMedia?.length ? "visible" : "hidden"}>
            <div className="flex justify-center items-center gap-3 max-md:w-full">
                {copyright?.socialMedia?.map(media => {
                    const IconComponent = iconsMap[media.icon];
                    return (
                        <a key={media?.name} href={media?.url} className="block text-white border border-teal-900 rounded-lg p-1 bg-gray-900">
                            <IconComponent size={30} />
                        </a>
                    );
                })}
            </div>
        </Activity>
    );
}


export default SocialMedia;