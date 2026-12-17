import { useState, useReducer, Activity } from "react";
import { motion } from "motion/react"
import Swal from "sweetalert2";
import emailjs from '@emailjs/browser';

import SocialMedia from "@/components/SocialMedia/SocialMedia";
import { contact } from "@/data/data.json";

import { CHANGE_FIELD, RESET } from "../../../../../../actions/ContactFormActions";
import { ContactFormReducer, initialFormData } from "../../../../../../reducers/ContactFormReducer";

import "./style.css";

const Contact = () => {
    const publicKey = import.meta.env.VITE_EMAIL_PUBLIC_KEY;
    const serviceId = import.meta.env.VITE_EMAIL_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAIL_TEMPLATE_ID;

    const [isSend, setIsSend] = useState(false);
    const [formData, dispatch] = useReducer(ContactFormReducer, initialFormData);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSend(true);

        try {
            const result = await emailjs.send(
                serviceId,
                templateId,
                {
                    ...formData,
                    time: new Date()
                },
                publicKey
            );
            if (result.text === "OK") {
                Swal.fire({
                    icon: 'success',
                    title: 'Congratulations !',
                    text: 'Your message has been sent !',
                    confirmButtonText: 'OK'
                });
                dispatch({ type: RESET });
                setIsSend(false);
            }
        }
        catch (error) {
            Swal.fire({
                icon: 'error',
                title: 'Oops !',
                text: `Failed to send the message !\nPlease check your connection.\nOr\n${error?.message}`,
                confirmButtonText: 'OK'
            });
            dispatch({ type: RESET });
            setIsSend(false);
        }
    }

    return (
        <div className="pt-30 md:pt-40 container flex max-md:flex-col justify-around items-center md:items-start gap-y-10" id="contact">
            <motion.div
                className="flex flex-col justify-start items-start gap-y-6 w-full sm:w-100"
                initial={{ x: -250, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true, amount: 0.3 }}
            >
                <h2 className="text-4xl lg:text-5xl text-white capitalize font-ubuntuBold leading-tight max-md:text-center">
                    {contact?.title}
                </h2>
                <p className="text-sm xs:text-base capitalize text-slate-600 font-ubuntuMedium max-md:text-center">
                    {contact?.description}
                </p>
                <SocialMedia />
            </motion.div>
            <motion.form
                className="flex flex-col gap-y-4 justify-start items-start *:w-full w-full sm:w-130"
                onSubmit={e => handleSubmit(e)}
                initial={{ x: 250, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true, amount: 0.3 }}
            >
                <div className="flex flex-col gap-y-4 justify-start items-start *:w-full w-full sm:w-130 border border-slate-800 rounded-2xl overflow-hidden backdrop-blur-2xl bg-[#050d15]">
                    <div className="flex justify-between items-center border-b border-b-slate-800 bg-[#0b1623]">
                        <div className="flex justify-start items-center gap-x-3 pl-5">
                            <div className="size-3 bg-amber-500 rounded-full flex justify-center items-center">
                                <div className="bg-amber-500 rounded-full size-3 animate-ping" />
                            </div>
                            <span className="text-slate-500 capitalize font-ubuntuMedium text-sm">contact me</span>
                        </div>
                        <div className="flex justify-end items-center gap-x-2 *:size-2.5 *:rounded-full pr-5 py-4.5 *:cursor-pointer">
                            <div className="bg-[#27C93F]"></div>
                            <div className="bg-[#FFBD2E]"></div>
                            <div className="bg-[#FF5F56]"></div>
                        </div>
                    </div>
                    <div className="px-5 flex flex-col justify-between items-center gap-y-5 *:w-full">
                        <div className="flex max-sm:flex-col max-sm:*:w-full gap-4 justify-between items-center">
                            <div>
                                <label htmlFor="name" className="form-label">
                                    name :
                                </label>
                                <input
                                    type="text"
                                    placeholder="your name"
                                    className="form-input"
                                    id="name"
                                    name="name"
                                    onChange={e => dispatch({ type: CHANGE_FIELD, field: e.target.name, payload: e.target.value })}
                                    value={formData.name}
                                    required
                                />
                            </div>
                            <div>
                                <label htmlFor="subject" className="form-label">
                                    subject :
                                </label>
                                <input
                                    type="text"
                                    placeholder="your subject"
                                    className="form-input"
                                    id="subject"
                                    name="subject"
                                    onChange={e => dispatch({ type: CHANGE_FIELD, field: e.target.name, payload: e.target.value })}
                                    value={formData.subject}
                                    required
                                />
                            </div>
                        </div>
                        <div>
                            <label htmlFor="email" className="form-label">
                                email :
                            </label>
                            <input
                                type="email"
                                placeholder="your email"
                                className="form-input"
                                id="email"
                                name="email"
                                onChange={e => dispatch({ type: CHANGE_FIELD, field: e.target.name, payload: e.target.value })}
                                value={formData.email}
                                required
                            />
                        </div>
                        <div>
                            <label htmlFor="message" className="form-label">
                                message :
                            </label>
                            <textarea
                                placeholder="your message"
                                className="form-input"
                                id="message"
                                name="message"
                                onChange={e => dispatch({ type: CHANGE_FIELD, field: e.target.name, payload: e.target.value })}
                                value={formData.message}
                                required
                            />
                        </div>
                        <div className="flex justify-between items-center gap-3 pb-5">
                            <button
                                type="submit"
                                className="flex-2/3 flex justify-center items-center gap-2 text-white bg-emerald-600 rounded-lg capitalize py-3 font-ubuntuBold border border-emerald-600 transition-all duration-200 cursor-pointer hover:bg-transparent hover:text-emerald-600 hover:*:border-emerald-600 hover:*:border-b-transparent"
                            >
                                {isSend ?
                                    <>
                                        sending
                                        <div className="animate-spin size-5 border-2 border-white border-b-transparent rounded-full" />
                                    </>
                                    : "send message"
                                }
                            </button>
                            <button
                                type="reset"
                                onClick={() => dispatch({ type: RESET })}
                                className="flex-1/3 flex justify-center items-center gap-2 text-white bg-orange-400 rounded-lg capitalize py-3 font-ubuntuBold border border-orange-400 transition-all duration-200 cursor-pointer hover:bg-transparent hover:text-orange-400 hover:*:border-orange-400 hover:*:border-b-transparent"
                            >
                                reset
                            </button>
                        </div>
                    </div>
                </div>
            </motion.form>
        </div>
    );
}

export default Contact;
