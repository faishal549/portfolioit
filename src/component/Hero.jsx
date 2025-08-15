import { Link } from "react-scroll";

const Hero = () => {
    return (
        <section
            id="home"
            className="min-h-screen flex flex-col md:flex-row items-center justify-between px-6 md:px-16 bg-gradient-to-r from-blue-50 to-white"
        >
            {/* Left Content */}
            <div className="flex-1 text-center md:text-left space-y-6">
                <h1 className="text-4xl md:text-6xl font-bold text-gray-800">
                    Hi, I’m <span className="text-blue-500">Faishal</span>
                </h1>
                <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                    I’m a passionate <span className="font-semibold">Full Stack Developer</span>
                    with experience in building modern, responsive web applications.
                    I love creating clean, functional, and user-friendly interfaces.
                </p>
                <div className="space-x-4">
                    <Link to="projects"
                        className="px-6 py-3 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600 transition-all duration-300"
                    >
                        View My Work
                    </Link>
                    <Link to="contact"
                        className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg shadow hover:bg-gray-300 transition-all duration-300"
                    >
                        Contact Me
                    </Link>
                </div>
            </div>

            {/* Right Content - Profile Image */}
            <div className="flex-1 mt-10 md:mt-0 flex justify-center">
                <div className="relative w-72 h-72 md:w-96 md:h-96">
                    <img
                        src="/pic.jpg" // replace with your image path
                        alt="Profile"
                        className="rounded-full object-cover w-full h-full border-4 border-blue-500 shadow-lg"
                    />
                    {/* Glow effect */}
                    <div className="absolute inset-0 rounded-full border-4 border-blue-300 animate-pulse opacity-50"></div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
