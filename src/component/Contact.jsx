import { FaEnvelope, FaGithub, FaLinkedin, FaMapMarkerAlt } from "react-icons/fa";

const Contact = () => {
    return (
        <section className="bg-white py-16 px-6" id="contact">
            {/* Heading */}
            <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">Contact</h2>
                <p className="text-gray-600 max-w-xl mx-auto">
                    I’m a fresher passionate about Web Development and open to exciting
                    opportunities. I’m willing to work in any location preferred by the
                    recruiter.
                </p>
            </div>

            {/* Contact Cards */}
            <div className="max-w-4xl mx-auto grid sm:grid-cols-2 md:grid-cols-4 gap-6">
                <a
                    href="mailto:yourname@example.com"
                    className="flex flex-col items-center bg-blue-50 p-6 rounded-xl hover:shadow-lg transition"
                >
                    <FaEnvelope className="text-blue-600 text-3xl mb-2" />
                    <p className="text-gray-800 font-medium">Email</p>
                    <span className="text-gray-600 text-sm">fslazim@gmail.com</span>
                </a>

                <a
                    href="https://github.com/yourgithub"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center bg-gray-100 p-6 rounded-xl hover:shadow-lg transition"
                >
                    <FaGithub className="text-gray-800 text-3xl mb-2" />
                    <p className="text-gray-800 font-medium">GitHub</p>
                    <span className="text-gray-600 text-sm">https://github.com/faishal549</span>
                </a>

                <a
                    href="https://www.linkedin.com/in/faishal-saifi-832184158/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center bg-blue-100 p-6 rounded-xl hover:shadow-lg transition"
                >
                    <FaLinkedin className="text-blue-700 text-3xl mb-2" />
                    <p className="text-gray-800 font-medium">LinkedIn</p>
                    <span className="text-gray-600 text-sm">faishal-saifi-832184158/</span>
                </a>

                <div className="flex flex-col items-center bg-green-50 p-6 rounded-xl">
                    <FaMapMarkerAlt className="text-green-600 text-3xl mb-2" />
                    <p className="text-gray-800 font-medium">Location</p>
                    <span className="text-gray-600 text-sm">Open to any location</span>
                </div>
            </div>
        </section>
    );
};

export default Contact;
