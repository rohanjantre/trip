import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import API from "../api/axios";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";



function Dashboard() {

    const [documents, setDocuments] = useState([]);

    const [loading, setLoading] = useState(true);

    const [user, setUser] = useState(null);

    const [loadedImages, setLoadedImages] = useState({});

    // FETCH USER
    const fetchUser = async () => {

        try {

            const res = await API.get("/auth/me");

            setUser(res.data);

        } catch (error) {

            console.log(error);

        }

    };

    // FETCH DOCUMENTS
    const fetchDocuments = async () => {

        try {

            const res = await API.get(
                "/upload/my-documents"
            );

            const tripsObject = res.data?.trips || {};

            const tripsArray = Object.entries(tripsObject).map(
                ([tripKey, tripValue]) => ({
                    tripKey,
                    ...tripValue,
                })
            );

            setDocuments(tripsArray);

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        fetchUser();

        fetchDocuments();

    }, []);

    // LOGOUT
    const handleLogout = () => {

        localStorage.removeItem("token");

        window.location.href = "/";
        toast.success(
            "Logout successfully"
        )


    };


    return (

        <div className="min-h-screen text-white overflow-hidden relative z-10">
            <div className="fixed inset-0 z-0 overflow-hidden">

                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover"
                >
                    <source
                        src="/videos/test.mp4"
                        type="video/mp4"
                    />
                </video>

                <div className="absolute inset-0 bg-black/30" />

                <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/60 to-black" />

            </div>
            {/* BACKGROUND GLOW */}
            <div className="fixed top-[-200px] right-[-200px] w-[600px] h-[600px] bg-white/10 blur-[180px] rounded-full" />

            <Navbar user={user} />

            <div className="fixed top-20 left-10 w-[400px] h-[400px] bg-blue-500/20 blur-[200px] rounded-full -z-10" />

            <div className="fixed bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/20 blur-[220px] rounded-full -z-10" />

            {/* HERO SECTION */}
            <section className="relative px-6 pt-20 pb-16">

                <div className="max-w-7xl mx-auto">

                    <p className="text-zinc-500 text-lg">
                        Welcome Back
                    </p>

                    <div className="max-w-4xl">

                        <p className="uppercase tracking-[0.4em] text-zinc-400 text-xs mb-6">

                            AI POWERED TRAVEL PLANNER

                        </p>

                        <h1 className="text-5xl md:text-7xl font-black leading-none">

                            Welcome Back,
                            <br />

                            <span className="text-white">

                                {user?.name || "Traveler"}

                            </span>

                        </h1>

                        <p className="mt-8 text-zinc-300 text-lg max-w-2xl leading-relaxed">

                            Upload tickets, hotel reservations, visas and travel
                            documents. TRIPAI automatically creates complete travel
                            itineraries and keeps every trip organized.

                        </p>

                    </div>
                </div>

            </section>





            <div className="grid md:grid-cols-3 gap-6 mt-1 m-25">

                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8">

                    <h3 className="text-zinc-400">
                        Total Trips
                    </h3>

                    <p className="text-5xl font-black mt-3">
                        {documents.length}
                    </p>

                </div>

                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8">

                    <h3 className="text-zinc-400">
                        Documents
                    </h3>

                    <p className="text-5xl font-black mt-3">

                        {documents.reduce(
                            (acc, trip) =>
                                acc + (trip.documents?.length || 0),
                            0
                        )}

                    </p>

                </div>

                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8">

                    <h3 className="text-zinc-400">
                        AI Generated
                    </h3>

                    <p className="text-5xl font-black mt-3">

                        {documents.length}

                    </p>

                </div>

            </div>

            {/* MAIN CONTENT */}
            <section className="px-6 pb-24">

                <div className="max-w-7xl mx-auto">

                    <div className="mb-10">

                        <p className="uppercase tracking-[0.3em] text-zinc-500 text-xs mb-3">
                            Travel Documents
                        </p>

                        <h2 className="text-3xl md:text-4xl font-bold">
                            Recent Trips
                        </h2>

                    </div>


                    {/* LOADING */}
                    {loading && (

                        <div className="border border-white/10 bg-white/5 rounded-[40px] p-16 text-center">

                            <h2 className="text-4xl font-bold">
                                Loading Documents...
                            </h2>

                        </div>

                    )}


                    {/* EMPTY STATE */}
                    {!loading && documents.length === 0 && (

                        <div className="relative overflow-hidden border border-white/10 bg-white/5 rounded-[50px] p-10 lg:p-20">

                            {/* GLOW */}
                            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 blur-[160px] rounded-full" />



                            <div className="relative grid lg:grid-cols-2 gap-14 items-center">

                                {/* LEFT */}
                                <div>

                                    <p className="uppercase tracking-[0.4em] text-zinc-500 text-xs mb-5">
                                        AI TRAVEL PLANNER
                                    </p>

                                    <h2 className="text-5xl lg:text-7xl font-black leading-none">

                                        Start Your
                                        <br />
                                        First Trip.

                                    </h2>

                                    <p className="mt-8 text-zinc-400 text-lg leading-relaxed max-w-xl">

                                        Upload your flight tickets, hotel bookings,
                                        visas or travel PDFs and let AI generate
                                        complete itineraries automatically.

                                    </p>

                                    <div className="mt-10 flex flex-wrap gap-4">

                                        <button
                                            className="px-8 py-4 bg-white text-black rounded-full font-semibold hover:scale-105 transition-all duration-300"
                                        >
                                            Upload Documents
                                        </button>


                                        <button
                                            className="px-8 py-4 border border-white/20 rounded-full hover:bg-white hover:text-black transition-all duration-300"
                                        >
                                            Watch Demo
                                        </button>

                                    </div>

                                </div>

                                {/* RIGHT IMAGE */}
                                <div className="relative">

                                    <img
                                        src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
                                        alt="travel"
                                        className="w-full h-[500px] object-cover rounded-[40px]"
                                    />



                                    {/* FLOATING CARD */}
                                    <div className="absolute bottom-6 left-6 bg-black/70 backdrop-blur-xl border border-white/10 rounded-3xl p-5">

                                        <p className="text-zinc-400 text-sm uppercase tracking-[0.2em]">
                                            AI Suggestion
                                        </p>

                                        <h3 className="text-2xl font-bold mt-2">
                                            Bali • 5 Day Trip
                                        </h3>

                                        <p className="text-zinc-400 mt-2">
                                            Beaches, Resorts & Sunset Cafes
                                        </p>

                                    </div>

                                </div>

                            </div>

                        </div>

                    )}

                    {/* DOCUMENTS */}
                    {!loading && documents.length > 0 && (

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

                            {documents.map((trip) => (

                                <div
                                    key={trip.tripKey}
                                    className="border border-white/20 bg-black/70 backdrop-blur-xl rounded-[30px] p-6 hover:translate-y-[-8px] transition-all duration-500"
                                >

                                    {/* THUMBNAIL */}
                                    <div className="relative w-full h-56 rounded-3xl overflow-hidden bg-zinc-900 mb-6">

                                        {!loadedImages[trip.tripKey] && (
                                            <div className="absolute inset-0 animate-pulse bg-zinc-800" />
                                        )}

                                        {trip.documents?.[0]?.fileType?.includes("image") ? (

                                            <img
                                                src={trip.documents[0].fileUrl}
                                                alt="trip"
                                                onLoad={() =>
                                                    setLoadedImages((prev) => ({
                                                        ...prev,
                                                        [trip.tripKey]: true,
                                                    }))
                                                }
                                                className={`w-full h-full object-cover transition-opacity duration-500 ${loadedImages[trip.tripKey]
                                                    ? "opacity-100"
                                                    : "opacity-0"
                                                    }`}
                                            />

                                        ) : (

                                            <div className="w-full h-full flex items-center justify-center text-6xl font-black text-white">

                                                PDF

                                            </div>

                                        )}

                                    </div>

                                    {/* TRIP TITLE */}
                                    <h3 className="text-2xl font-bold mb-3">

                                        {trip.tripKey.toUpperCase()}

                                    </h3>

                                    {/* FILE INFO */}
                                    <p className="text-zinc-400 text-sm">

                                        {trip.documents?.length || 0} Document(s)

                                    </p>

                                    {/* EXTRACTED TEXT */}
                                    <p className="mt-4 text-zinc-400 line-clamp-4 min-h-[100px]">

                                        {trip.documents?.[0]?.extractedText
                                            ? trip.documents[0].extractedText.slice(0, 140)
                                            : "No extracted text available"}

                                    </p>

                                    {/* DATE */}
                                    <p className="text-xs text-zinc-500 mt-3">

                                        {new Date(trip.createdAt).toLocaleDateString()}

                                    </p>

                                    {/* BUTTON */}
                                    <button
                                        className="mt-6 w-full py-4 rounded-2xl bg-white text-black font-semibold hover:scale-[1.02] transition-all duration-300"
                                    >

                                        View Itinerary

                                    </button>

                                </div>

                            ))}

                        </div>

                    )}
                </div>

            </section>


            {/* FOOTER */}
            <footer className="border-t border-white/10 py-10 px-6 text-center text-zinc-500 text-sm">

                AI Travel Itinerary Generator • MERN + OpenAI Project

            </footer>

        </div>
    );
}

export default Dashboard;