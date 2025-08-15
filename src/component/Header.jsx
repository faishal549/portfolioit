import { Link } from "react-scroll";

const Header = () => {
    const activeClass =
        "text-blue-500 font-bold border-b-2 border-blue-500 cursor-pointer";
    const baseClass =
        "hover:text-blue-400 transition cursor-pointer";

    return (
        <div className="sticky top-0 z-50 flex justify-around shadow-2xl bg-[#FAF9F6] py-4">
            {/* Logo */}
            <div>
                <img src="logoo.png" alt="logo" className="h-16 w-32" />
            </div>

            {/* Menu */}
            <ul className="flex gap-12 my-auto text-lg">
                <Link
                    to="home"
                    smooth={true}
                    offset={-80}
                    duration={500}
                    spy={true}
                    activeClass={activeClass}
                    className={baseClass}
                >
                    Home
                </Link>

                <Link
                    to="tech"
                    smooth={true}
                    offset={-80}
                    duration={500}
                    spy={true}
                    activeClass={activeClass}
                    className={baseClass}
                >
                    Tech-Stack
                </Link>

                <Link
                    to="recognition"
                    smooth={true}
                    offset={-80}
                    duration={500}
                    spy={true}
                    activeClass={activeClass}
                    className={baseClass}
                >
                    Recognition
                </Link>

                <Link
                    to="projects"
                    smooth={true}
                    offset={-80}
                    duration={500}
                    spy={true}
                    activeClass={activeClass}
                    className={baseClass}
                >
                    Projects
                </Link>

                <Link
                    to="contact"
                    smooth={true}
                    offset={-80}
                    duration={500}
                    spy={true}
                    activeClass={activeClass}
                    className={baseClass}
                >
                    Contact
                </Link>
            </ul>
        </div>
    );
};

export default Header;
