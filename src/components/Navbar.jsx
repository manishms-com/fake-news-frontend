
import { Link } from "react-router-dom";
import { MdDarkMode, MdLightMode } from "react-icons/md";
import { useState } from "react";

const navLinks = [
    {
        id: 1,
        name: "Home",
        to: "/",
    },
    {
        id: 2,
        name: "About",
        to: "/about",
    },
    {
        id: 3,
        name: "How It Works",
        to: "/how-it-works",
    },
];

function Navbar() {
    const [darkMode, setDarkMode] = useState(() =>
        document.documentElement.classList.contains("dark")
    );

    const toggleDarkMode = () => {
        const nextDarkMode = !darkMode;
        document.documentElement.classList.toggle("dark", nextDarkMode);
        setDarkMode(nextDarkMode);
    };

    return (
        <nav
            className="
                mx-2 my-4 sm:mx-4
                rounded-2xl
                p-1.5
                backdrop-blur-2xl
                transition-all duration-300
            "
        >
            <div
                className="
                    flex items-center justify-between
                    gap-3
                    rounded-xl
                    border border-white/20
                    bg-gray-400/30
                    px-3 py-2
                    sm:px-5 sm:py-3
                    md:px-6
                    dark:border-white/5
                    dark:bg-white/3
                "
            >
                <Link
                    to="/"
                    className="
                        shrink-0
                        text-xl sm:text-2xl
                        font-logo font-bold uppercase tracking-tight
                        text-violet-700
                        transition-colors duration-300
                        hover:text-violet-500
                        dark:text-white
                        dark:hover:text-violet-300
                    "
                >
                    Fake<span className="text-pink-600 dark:text-violet-400">News</span>
                </Link>

                <div
                    className="
                        hidden md:flex
                        flex-1 items-center justify-center
                        gap-1 lg:gap-2
                    "
                >
                    {navLinks.map((link) => (
                        <Link
                            key={link.id}
                            to={link.to}
                            className="
                                rounded-xl
                                px-3 py-2 lg:px-4
                                font-logo font-medium
                                text-sm lg:text-base
                                text-slate-700
                                transition-all duration-300 ease-out
                                hover:-translate-y-0.5
                                hover:bg-white/60
                                hover:text-violet-700
                                dark:text-slate-200
                                dark:hover:bg-white/10
                                dark:hover:text-violet-300
                            "
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                <button
                    onClick={toggleDarkMode}
                    aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
                    className="
                        flex h-10 w-10 sm:h-11 sm:w-11
                        shrink-0 items-center justify-center
                        rounded-full
                        border border-white/40
                        bg-white/40
                        text-slate-700
                        shadow-sm
                        transition-all duration-300
                        hover:scale-105
                        hover:bg-white/70
                        active:scale-95
                        dark:border-white/10
                        dark:bg-white/5
                        dark:text-amber-300
                        dark:hover:bg-white/10
                    "
                >
                    {darkMode ? (
                        <MdLightMode className="text-xl" />
                    ) : (
                        <MdDarkMode className="text-xl" />
                    )}
                </button>
            </div>
        </nav>
    );
}

export default Navbar;
