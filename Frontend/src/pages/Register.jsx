import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import API from "../api/axios";

import toast from "react-hot-toast";



function Register() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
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

        if (
            !formData.name ||
            !formData.email ||
            !formData.password
        ) {

            return toast.error(
                "Please fill all fields"
            );

        }

        try {

            const res = await API.post(
                "/api/auth/register",
                formData
            );

            localStorage.setItem(
                "token",
                res.data.token
            );

            navigate("/dashboard");

            toast.success(
                "Account Created Successfully"
            );

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Registration Failed"
            );

        }

    };






    return (

        <div className="h-screen bg-black text-white overflow-hidden relative">

            {/* GLOW */}
            <div className="absolute bottom-[-150px] right-[-150px] w-[350px] h-[350px] bg-white/10 blur-[140px] rounded-full" />



            <div className="grid lg:grid-cols-2 h-full">

                {/* LEFT IMAGE */}
                <div className="relative hidden lg:block">

                    <img
                        src="https://images.unsplash.com/photo-1493558103817-58b2924bce98"
                        alt="travel"
                        className="w-full h-full object-cover"
                    />


                    {/* OVERLAY */}
                    <div className="absolute inset-0 bg-black/50" />



                    {/* TEXT */}
                    <div className="absolute bottom-10 left-10 max-w-md">

                        <p className="uppercase tracking-[0.35em] text-zinc-300 text-xs mb-4">
                            START YOUR JOURNEY
                        </p>

                        <h1 className="text-4xl lg:text-5xl font-black leading-tight">

                            Travel
                            <br />
                            Smarter

                        </h1>

                        <p className="mt-4 text-zinc-300 text-base leading-relaxed">

                            Create intelligent itineraries from
                            flights, hotels and travel documents.

                        </p>

                    </div>

                </div>







                {/* RIGHT SIDE */}
                <div className="flex items-center justify-center px-6">

                    <div className="w-full max-w-lg border border-white/10 bg-white/5 backdrop-blur-2xl rounded-[35px] p-8 md:p-10">

                        {/* HEADER */}
                        <div className="mb-10">

                            <h1 className="text-4xl font-black">
                                Create Account
                            </h1>

                            <p className="text-zinc-500 mt-3">
                                Start planning smarter trips
                            </p>

                        </div>






                        {/* FORM */}
                        <form
                            onSubmit={handleSubmit}
                            className="space-y-5"
                        >

                            {/* NAME */}
                            <div>

                                <label className="text-sm text-zinc-400 mb-2 block">
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Enter full name"
                                    onChange={handleChange}
                                    className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-3 outline-none focus:border-white transition-all duration-300"
                                />

                            </div>






                            {/* EMAIL */}
                            <div>

                                <label className="text-sm text-zinc-400 mb-2 block">
                                    Email
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter email"
                                    onChange={handleChange}
                                    className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-3 outline-none focus:border-white transition-all duration-300"
                                />

                            </div>






                            {/* PASSWORD */}
                            <div>

                                <label className="text-sm text-zinc-400 mb-2 block">
                                    Password
                                </label>

                                <input
                                    type="password"
                                    name="password"
                                    placeholder="Create password"
                                    onChange={handleChange}
                                    className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-3 outline-none focus:border-white transition-all duration-300"
                                />

                            </div>






                            {/* BUTTON */}
                            <button
                                type="submit"
                                className="w-full py-3 rounded-2xl bg-white text-black font-semibold hover:scale-[1.02] transition-all duration-300"
                            >

                                Create Account

                            </button>

                        </form>






                        {/* FOOTER */}
                        <p className="text-zinc-500 mt-6 text-center">

                            Already have an account?

                            <Link
                                to="/"
                                className="text-white ml-2 hover:text-zinc-400 transition-all duration-300"
                            >
                                Login
                            </Link>

                        </p>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Register;