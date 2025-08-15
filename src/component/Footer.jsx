import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white py-8 mt-12">
            <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8 text-center md:text-left">

                {/* About / Logo */}
                <div>
                    <h2 className="text-2xl font-bold mb-2">Faishal</h2>
                    <p className="text-gray-400 text-sm">
                        Fresher | MERN Stack Developer | Open to Work Anywhere
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
                    <ul className="space-y-2 text-gray-400">
                        <li><a href="#about" className="hover:text-white transition">About</a></li>
                        <li><a href="#tech" className="hover:text-white transition">Tech Stack</a></li>
                        <li><a href="#projects" className="hover:text-white transition">Projects</a></li>
                        <li><a href="#recognition" className="hover:text-white transition">Recognition</a></li>
                        <li><a href="#contact" className="hover:text-white transition">Contact</a></li>
                    </ul>
                </div>

                {/* Social Links */}
                <div>
                    <h3 className="text-lg font-semibold mb-3">Connect</h3>
                    <div className="flex justify-center md:justify-start gap-4">
                        <a
                            href="fslazim@gmail.com"
                            className="hover:text-blue-400 transition"
                        >
                            <FaEnvelope size={22} />
                        </a>
                        <a
                            href="https://github.com/faishal549"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-gray-400 transition"
                        >
                            <FaGithub size={22} />
                        </a>
                        <a
                            href="https://www.linkedin.com/in/faishal-saifi-832184158/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-blue-500 transition"
                        >
                            <FaLinkedin size={22} />
                        </a>
                    </div>
                </div>
            </div>

            {/* Bottom Line */}
            <div className="text-center text-gray-500 text-sm mt-6 border-t border-gray-700 pt-4">
                © {new Date().getFullYear()} Faishal. All Rights Reserved.
            </div>
        </footer>
    );
};

export default Footer;
