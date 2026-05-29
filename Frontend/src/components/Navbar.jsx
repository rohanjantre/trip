import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

function Navbar({ user }) {

    const navigate = useNavigate();

    const handleLogout = () => {

        localStorage.removeItem("token");

        toast.success("Logout Successfully");

        navigate("/");
    };

    return (

        <nav className="sticky top-0 z-50 border-b border-white/10 bg-black/40 backdrop-blur-xl">

            <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

                {/* LOGO */}
                <h1 className="text-3xl font-black tracking-tight">
                    TRIP<span className="text-zinc-400">AI</span>
                </h1>

                {/* MENU */}
                <div className="hidden md:flex items-center gap-10 text-sm uppercase tracking-[0.2em]">

                    <Link
                        to="/dashboard"
                        className="hover:text-zinc-400 transition-all duration-300"
                    >
                        Dashboard
                    </Link>

                    <Link
                        to="/upload"
                        className="hover:text-zinc-400 transition-all duration-300"
                    >
                        Upload
                    </Link>

                    <Link
                        to="/history"
                        className="hover:text-zinc-400 transition-all duration-300"
                    >
                        History
                    </Link>

                </div>

                {/* USER */}
                <div className="flex items-center gap-4">

                    <div className="w-11 h-11 rounded-full bg-white text-black flex items-center justify-center font-bold text-lg">

                        {user?.name?.charAt(0) || "U"}

                    </div>

                    <button
                        onClick={handleLogout}
                        className="px-6 py-3 rounded-full border border-white/20 hover:bg-white hover:text-black transition-all duration-300"
                    >
                        Logout
                    </button>

                </div>

            </div>

        </nav>

    );
}

export default Navbar;