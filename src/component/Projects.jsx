const Projects = () => {
    const projects = [
        {
            title: "CareerGrid",
            description:
                "A portfolio directory where users can create and share resumes, and recruiters can filter and view profiles.",
            image: "/public/cg.png",
            tech: ["React", "Node.js", "Express", "MongoDB", "TailwindCSS", "Redux"],
            liveLink: "https://careergrid-1.onrender.com",
            githubLink: "https://github.com/faishal549/CareerGrid.git",
        },
        {
            title: "Netflix-GPT",
            description:
                "AI-powered movie recommendation web app. Integrated OpenAI GPT API to suggest movies based on user preferences.",
            image: "/public/ng.png",
            tech: ["React", "OpenAI API", "Redux", "React-Router", "TailwindCSS"],
            liveLink: "https://movie-net-flixgpt.netlify.app",
            githubLink: "https://github.com/faishal549/NetflixGPT.git",
        },
        {
            title: "DevTinder",
            description:
                "A full-stack social platform where developers can connect, send friend requests, and manage connections.",
            image: "/public/dt.png",
            tech: ["React", "Node.js", "Express", "MongoDB", "TailwindCSS", "Redux"],
            liveLink: "https://devtinder.club",
            githubLink: "https://github.com/faishal549/DevTinder.git",
        },
        {
            title: "Portfolio Website",
            description:
                "A personal portfolio website showcasing my skills, projects, and certificates with a modern UI.",
            image: "/public/pf.png",
            tech: ["React", "TailwindCSS", "React-Scroll"],
            liveLink: "#",
            githubLink: "#",
        },
        // Add more projects here...
    ];

    return (
        <section className="bg-gray-50 py-16 px-6">
            {/* Heading */}
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">Projects</h2>
                <p className="text-gray-600">
                    Here are some of the projects I have built using various technologies.
                </p>
            </div>

            {/* Project Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
                {projects.map((project, index) => (
                    <div
                        key={index}
                        className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300 flex flex-col"
                    >
                        {/* Project Image */}
                        <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
                        />

                        {/* Project Info */}
                        <div className="p-5 flex flex-col flex-grow">
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">
                                {project.title}
                            </h3>
                            <p className="text-gray-600 mb-4">{project.description}</p>

                            {/* Tech Stack */}
                            <div className="flex flex-wrap gap-2 mb-4">
                                {project.tech.map((tech, i) => (
                                    <span
                                        key={i}
                                        className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            {/* Buttons */}
                            <div className="mt-auto flex gap-4">
                                <a
                                    href={project.liveLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 bg-blue-600 text-white text-center py-2 rounded-lg hover:bg-blue-700 transition"
                                >
                                    Live Demo
                                </a>
                                <a
                                    href={project.githubLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 border border-gray-300 text-gray-700 text-center py-2 rounded-lg hover:bg-gray-100 transition"
                                >
                                    GitHub
                                </a>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Projects;
