import { useState, useRef, useMemo, memo } from "react";
import { TypeAnimation } from "react-type-animation";
import { heroText, terminalText, status } from "../../../../../../data/data.json";
import ResumePDF from "../../../../../../../public/assets/docs/mahdi-adham-resume.pdf";
import { MdOutlineFileDownload } from "react-icons/md";
import { IoMdArrowDown } from "react-icons/io";
import { motion } from "motion/react";

const Prompt = () => (
    <span className="mr-2 shrink-0">
        <span className="text-[#3ED68C]">root@kali</span>
        <span className="text-slate-400">:</span>
        <span className="text-sky-400">~</span>
        <span className="text-slate-400">$</span>
    </span>
);

const makeGates = (n) =>
    Array.from({ length: n }, () => {
        let resolve;
        const promise = new Promise((r) => {
            resolve = r;
        });
        return { promise, resolve };
    });

const TerminalLine = memo(({ i, cmd, total, ctrl }) => {
    const sequence = useMemo(() => {
        const c = ctrl.current;
        const isLast = i === total - 1;

        if (isLast) {
            return [
                500,
                cmd,
                2500,
                "",
                () => {
                    c.setVisible(i);
                    c.gates[i - 1].resolve();
                },
            ];
        }

        return [
            500,
            cmd,
            700,
            () => c.setVisible(i + 2),
            async () => {
                await c.gates[i].promise;
            },
            "",
            () => {
                if (i === 0) {
                    c.gates = makeGates(total);
                    c.setVisible(1);
                    c.setCycle((x) => x + 1);
                } else {
                    c.setVisible(i);
                    c.gates[i - 1].resolve();
                }
            },
        ];
    }, []);

    return (
        <div className="flex justify-start items-start">
            <Prompt />
            <TypeAnimation
                sequence={sequence}
                wrapper="p"
                speed={20}
                deletionSpeed={30}
                repeat={0}
                cursor={false}
                className="terminal-cursor text-white w-full"
            />
        </div>
    );
});

const Intro = () => {
    const [loading, setLoading] = useState(false);
    const { topTitle, title, subTitle } = heroText;

    const cmds = [terminalText?.firstText, terminalText?.secondText, terminalText?.thirdText]
        .map((t) => `echo "${t}"`);

    const [visible, setVisible] = useState(1);
    const [cycle, setCycle] = useState(0);

    const ctrl = useRef(null);
    if (!ctrl.current) {
        ctrl.current = {
            gates: makeGates(cmds.length),
            setVisible,
            setCycle,
        };
    }

    const handleDownload = () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
        }, 3000);
    }

    return (
        <div className="container flex max-xl:flex-col justify-around items-center gap-y-20 sm:mt-60 mt-40 relative">
            <motion.div
                className="xl:w-1/3"
                initial={{ y: 100, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
            >
                <div className="flex flex-col justify-center items-center xl:items-start gap-3 sm:w-120">
                    <span className="text-[#E8C47C] capitalize relative before:content-[''] before:block before:w-6 before:h-0.5 before:bg-[#E8C47C] before:absolute before:top-1/2 before:-left-9 max-xl:after:content-[''] max-xl:after:block max-xl:after:w-6 max-xl:after:h-0.5 max-xl:after:bg-[#E8C47C] max-xl:after:absolute max-xl:after:top-1/2 max-xl:after:-right-9 text-sm font-ubuntuMedium xl:ml-10">
                        {topTitle}
                    </span>
                    <h1 className="text-white text-4xl xs:text-5xl capitalize font-ubuntuBold xs:w-110 leading-12 xs:leading-14 max-xl:text-center">
                        {title}
                    </h1>
                    <p className="capitalize text-white/60 text-lg max-xl:text-center">
                        {subTitle}
                    </p>
                    <div className="flex justify-between items-center gap-4 flex-wrap mt-5 w-full *:flex-1">
                        <a href={ResumePDF} download className="bg-emerald-700 border-2 border-emerald-700 flex justify-center items-center gap-3 rounded-lg px-2 lg:px-5 max-md:text-sm max-xs:text-xs! h-12 capitalize hover:bg-transparent hover:text-emerald-600 transition-all duration-300 font-ubuntuMedium hover:*:border-emerald-600 hover:*:border-t-transparent" onClick={handleDownload}>
                            download cV
                            {loading ?
                                <div className="animate-spin size-5 border-2 border-black border-b-transparent rounded-full"></div>
                                : <MdOutlineFileDownload size={25} />
                            }
                        </a>
                        <a href="#about" className="bg-slate-800 border-2 border-slate-800 transition-all duration-300 hover:bg-transparent hover:text-slate-500 text-white flex justify-center items-center gap-3 rounded-lg px-2 lg:px-5 max-md:text-sm max-xs:text-xs! h-12 capitalize">
                            scroll down
                            <IoMdArrowDown size={22} />
                        </a>
                    </div>
                </div>
            </motion.div>
            <motion.div
                initial={{ x: -200, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true, amount: 0.3 }}
            >
                <div className="relative border border-emerald-500/20 rounded-2xl overflow-hidden sm:w-130 h-110 sm:h-90 shadow-[0_0_30px_rgba(62,214,140,0.15)]">
                    <div className="flex justify-between items-center border-b border-b-emerald-500/20 py-3 pl-5 bg-[#0b1623]">
                        <div className="flex justify-end items-center gap-x-2 *:size-2.5 *:rounded-full order-1 pr-5 *:cursor-pointer">
                            <div className="bg-[#27C93F]"></div>
                            <div className="bg-[#FFBD2E]"></div>
                            <div className="bg-[#FF5F56]"></div>
                        </div>
                        <div className="flex justify-start items-center gap-3">
                            <div className={`size-3 ${status ? "bg-emerald-500" : "bg-red-500"} rounded-full flex justify-center items-center`}>
                                <div className={`${status ? "bg-emerald-500" : "bg-red-500"} rounded-full size-3 animate-ping`} />
                            </div>
                            <span className="text-slate-500 text-xs font-liberationMonoRegular">
                                root@kali:~$ {status ? "open to work" : "busy"}
                            </span>
                        </div>
                    </div>

                    <div dir="ltr" className="relative p-5 space-y-2 h-full text-[#3ED68C] bg-[#050d15] font-liberationMonoBold text-[13px] leading-relaxed [text-shadow:0_0_6px_rgba(62,214,140,0.55)]">
                        <div className="pointer-events-none absolute inset-0 opacity-20 bg-[repeating-linear-gradient(0deg,rgba(0,0,0,0.6)_0px,rgba(0,0,0,0.6)_1px,transparent_1px,transparent_3px)]" />
                        <p>
                            <Prompt />
                            sudo apt update -y
                        </p>
                        <p className="text-slate-500">
                            Hit:1 http://kali.org/kali kali-rolling InRelease
                            <br />
                            Reading package lists... <span className="text-[#3ED68C]">Done</span>
                        </p>
                        <p>
                            <Prompt />
                            cd /home/mahdiadham.ir
                        </p>
                        <p className="text-[#E8C47C]">[+] access granted_</p>

                        {cmds.map((cmd, i) =>
                            i < visible ? (
                                <TerminalLine
                                    key={`${cycle}-${i}`}
                                    i={i}
                                    cmd={cmd}
                                    total={cmds.length}
                                    ctrl={ctrl}
                                />
                            ) : null
                        )}
                    </div>
                </div>
            </motion.div>
        </div>
    );
}

export default Intro;