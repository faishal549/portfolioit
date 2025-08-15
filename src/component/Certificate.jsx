const Certificate = () => {
    const certificates = [
        {
            title: "React Developer Course",
            image: "/namaste-react.webp", // replace with your certificate image path
            link: "#", // optional: link to full certificate
        },
        {
            title: "Node.js Backend Course",
            image: "/namaste-node.webp",
            link: "#",
        },
    ];

    return (
        <section className="bg-gray-50 py-16 px-6">
            {/* Heading */}
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">Recognition</h2>
                <p className="text-gray-600">
                    Certificates earned from completing online courses in React and Node.js.
                </p>
            </div>

            {/* Certificates */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
                {certificates.map((cert, index) => (
                    <div
                        key={index}
                        className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl transition duration-300"
                    >
                        {cert.link ? (
                            <a href={cert.link} target="_blank" rel="noopener noreferrer">
                                <img
                                    src={cert.image}
                                    alt={cert.title}
                                    className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
                                />
                            </a>
                        ) : (
                            <img
                                src={cert.image}
                                alt={cert.title}
                                className="w-full h-64 object-cover"
                            />
                        )}
                        <div className="p-4 text-center">
                            <h3 className="text-lg font-semibold text-gray-800">
                                {cert.title}
                            </h3>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Certificate;
