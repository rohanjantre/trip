import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import API from "../api/axios";

import toast from "react-hot-toast";


function Login() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });




    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });

    };





    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.email || !formData.password) {

            return toast.error(
                "Please fill all fields"
            );

        }


        try {

            const res = await API.post(
                "/api/auth/login",
                formData
            );

            localStorage.setItem(
                "token",
                res.data.token
            );

            navigate("/dashboard");
            toast.success("Login Successful");

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Login Failed"
            );

        }

    };






    return (

        <div className="h-screen bg-black text-white overflow-hidden">

            <div className="grid lg:grid-cols-2 h-full">

                {/* LEFT SIDE */}
                <div className="relative hidden lg:block h-full overflow-hidden">

                    <img
                        src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
                        alt="travel"
                        className="w-full h-full object-cover"
                    />



                    {/* DARK OVERLAY */}
                    <div className="absolute inset-0 bg-black/40" />



                    {/* TEXT */}
                    <div className="absolute bottom-14 left-14 z-10 max-w-md">

                        <p className="uppercase tracking-[0.35em] text-zinc-300 text-xs mb-4">
                            AI TRAVEL PLANNER
                        </p>

                        <h1 className="text-5xl font-black leading-tight">

                            Explore
                            <br />
                            The World.

                        </h1>

                        <p className="mt-5 text-zinc-300 leading-relaxed">

                            Upload tickets, hotels and travel PDFs
                            to generate intelligent AI itineraries.

                        </p>

                    </div>

                </div>







                {/* RIGHT SIDE */}
                <div className="relative flex items-center justify-center px-8">

                    {/* GLOW */}
                    <div className="absolute w-[300px] h-[300px] bg-white/10 blur-[120px] rounded-full" />



                    {/* FORM CARD */}
                    <div className="relative z-10 w-full max-w-md border border-white/10 bg-white/5 backdrop-blur-2xl rounded-[32px] p-8">

                        {/* LOGO */}
                        <div className="mb-8">

                            <h1 className="text-5xl font-black tracking-tight">
                                TRIP<span className="text-zinc-500">AI</span>
                            </h1>

                            <p className="text-zinc-500 mt-3">
                                Welcome back to your dashboard
                            </p>

                        </div>






                        {/* FORM */}
                        <form
                            onSubmit={handleSubmit}
                            className="space-y-5"
                        >

                            {/* EMAIL */}
                            <div>

                                <label className="text-sm text-zinc-400 block mb-2">
                                    Email
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    onChange={handleChange}
                                    className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-white transition-all duration-300"
                                />

                            </div>






                            {/* PASSWORD */}
                            <div>

                                <label className="text-sm text-zinc-400 block mb-2">
                                    Password
                                </label>

                                <input
                                    type="password"
                                    name="password"
                                    placeholder="Enter your password"
                                    onChange={handleChange}
                                    className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-white transition-all duration-300"
                                />

                            </div>







                            {/* BUTTON */}
                            <button
                                type="submit"
                                className="w-full py-4 rounded-2xl bg-white text-black font-semibold hover:scale-[1.02] transition-all duration-300"
                            >

                                Login

                            </button>

                        </form>






                        {/* FOOTER */}
                        <p className="text-zinc-500 mt-6 text-center">

                            Don’t have an account?

                            <Link
                                to="/register"
                                className="text-white ml-2 hover:text-zinc-400 transition-all duration-300"
                            >
                                Register
                            </Link>

                        </p>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Login;