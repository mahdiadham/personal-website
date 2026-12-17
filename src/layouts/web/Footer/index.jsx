import SocialMedia from "@/components/SocialMedia/SocialMedia";
import { copyright } from "@/data/data.json";

const Footer = () => {
    const year = new Date().getFullYear();

    return (
        <footer className="border-t-2 border-t-slate-800 mt-10">
            <div className="container flex max-sm:flex-col justify-between items-center py-4 gap-y-5">
                <span className="text-slate-500 capitalize text-base font-ubuntuBold text-center">
                    © {year} {copyright.author} - all rights reserved.
                </span>
                <SocialMedia />
            </div>
        </footer>
    );
}

export default Footer;