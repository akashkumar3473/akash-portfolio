import { useState, useRef } from "react";

import emailjs from "@emailjs/browser";

import {
    Mail,
    MapPin,
    Phone,
    Send,
    CheckCircle,
    AlertCircle,
    Code,
    Laptop,
} from "lucide-react";

import {
    FaGithub,
    FaLinkedinIn,
} from "react-icons/fa6";

import "../styles/contact.css";

function Contact() {
    const form = useRef();

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null);

    const onSubmit = async (e) => {
        e.preventDefault();

        setIsSubmitting(true);
        setSubmitStatus(null);

        try {
            await emailjs.sendForm(
                "default_service",
                "template_9gft6u4",
                form.current,
                {
                    publicKey: "s4tmk6di8DSQouXw1",
                }
            );

            setSubmitStatus("success");
            form.current.reset();
        } catch (error) {
            console.error("EmailJS Error:", error);
            setSubmitStatus("error");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="section">
            <h2>Get In Touch</h2>

            <p className="contact-subtitle">
                Have a project in mind or just want to say hi?
            </p>

            <div className="contact-grid">

                <div className="contact-info-cards">

                    <div className="contact-info-card glass-card">
                        <div className="icon-box">
                            <Mail size={28} />
                        </div>

                        <div>
                            <h4>Email</h4>

                            <a
                                href="mailto:akashsingh34685@gmail.com"
                                className="contact-link-value"
                            >
                                akashsingh34685@gmail.com
                            </a>
                        </div>
                    </div>

                    <div className="contact-info-card glass-card">
                        <div className="icon-box">
                            <MapPin size={28} />
                        </div>

                        <div>
                            <h4>Location</h4>

                            <p>
                                Greater Noida, Uttar Pradesh, India
                            </p>
                        </div>
                    </div>

                    <div className="contact-info-card glass-card">
                        <div className="icon-box">
                            <Phone size={28} />
                        </div>

                        <div>
                            <h4>Socials</h4>

                            <div className="social-icons">

                                <a
                                    href="https://github.com/akashkumar3473"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="GitHub"
                                >
                                    <FaGithub />
                                </a>

                                <a
                                    href="https://www.linkedin.com/in/akash3473/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="LinkedIn"
                                >
                                    <FaLinkedinIn />
                                </a>

                                <a
                                    href="https://leetcode.com/u/akash_kumar_7050/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="LeetCode"
                                >
                                    <Code aria-hidden="true" />
                                </a>

                                <a
                                    href="https://codolio.com/profile/akash7050"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Codolio"
                                >
                                    <Laptop aria-hidden="true" />
                                </a>

                            </div>
                        </div>
                    </div>

                </div>

                <div className="contact-form-wrapper glass-card">

                    {submitStatus === "success" ? (
                        <div className="success-message">
                            <CheckCircle size={60} />

                            <h3>Message Sent Successfully!</h3>

                            <p>
                                Thank you for reaching out. I'll get back to you soon.
                            </p>
                        </div>
                    ) : (

                        <form
                            ref={form}
                            onSubmit={onSubmit}
                        >

                            <div className="form-row">

                                <div className="form-group">
                                    <label htmlFor="user_name">
                                        Name
                                    </label>

                                    <input
                                        id="user_name"
                                        type="text"
                                        name="user_name"
                                        placeholder="Your Name"
                                        className="form-input"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="user_email">
                                        Email
                                    </label>

                                    <input
                                        id="user_email"
                                        type="email"
                                        name="user_email"
                                        placeholder="you@gmail.com"
                                        className="form-input"
                                        required
                                    />
                                </div>

                            </div>

                            <div className="form-group">
                                <label htmlFor="message">
                                    Message
                                </label>

                                <textarea
                                    id="message"
                                    rows="5"
                                    name="message"
                                    placeholder="Your message..."
                                    className="form-textarea"
                                    required
                                />

                            </div>

                            <button
                                type="submit"
                                className="submit-btn"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? (
                                    "Sending..."
                                ) : (
                                    <>
                                        Send Message
                                        <Send size={18} />
                                    </>
                                )}
                            </button>

                            {submitStatus === "error" && (
                                <p className="error-text">
                                    <AlertCircle size={16} />
                                    Something went wrong. Please try again.
                                </p>
                            )}

                        </form>
                    )}

                </div>

            </div>
        </section>
    );
}

export default Contact;
