import { FaHtml5, FaCss3Alt, FaJs, FaNodeJs, FaReact, FaGitAlt } from "react-icons/fa";
import { SiTailwindcss, SiExpress } from "react-icons/si";
import { VscCode } from "react-icons/vsc";

const skills = [
    { name: "HTML", icon: <FaHtml5 className="text-orange-500 text-6xl" /> },
    { name: "CSS", icon: <FaCss3Alt className="text-blue-500 text-6xl" /> },
    { name: "Tailwind", icon: <SiTailwindcss className="text-cyan-400 text-6xl" /> },
    { name: "JavaScript", icon: <FaJs className="text-yellow-400 text-6xl" /> },
    { name: "Node.js", icon: <FaNodeJs className="text-green-500 text-6xl" /> },
    { name: "Express", icon: <SiExpress className="text-gray-700 text-6xl" /> },
    { name: "React", icon: <FaReact className="text-cyan-500 text-6xl" /> },
    { name: "Git", icon: <FaGitAlt className="text-red-500 text-6xl" /> },
    { name: "VS Code", icon: <VscCode className="text-blue-400 text-6xl" /> }
];

const Tech = () => {
    return (
        <section className="py-16 bg-gray-50">
            <div className="max-w-6xl mx-auto px-6">
                {/* Section Title */}
                <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
                    My <span className="text-blue-500">Tech Stack</span>
                </h2>

                {/* Skills Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
                    {skills.map((skill, index) => (
                        <div
                            key={index}
                            className="flex flex-col items-center bg-white p-6 rounded-xl shadow-md hover:shadow-xl hover:scale-105 transition duration-300"
                        >
                            {skill.icon}
                            <p className="mt-4 text-lg font-semibold text-gray-700">{skill.name}</p>
                        </div>
                    ))}+
                </div>
            </div>
        </section>
    );
};

export default Tech;
