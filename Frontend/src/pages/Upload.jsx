import { useState } from "react";
import API from "../api/axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

function Upload() {

  const [files, setFiles] = useState([]);

  const [loading, setLoading] = useState(false);

  const [tripData, setTripData] = useState(null);

  const navigate = useNavigate();



  const handleFileChange = (e) => {

    const selectedFiles = Array.from(
      e.target.files
    );

    if (selectedFiles.length > 5) {

      toast.error(
        "Maximum 5 documents allowed"
      );

      return;
    }

    setFiles(selectedFiles);

  };




  const handleUpload = async () => {

    if (files.length === 0) {

      toast.error(
        "Please select documents"
      );

      return;
    }

    try {

      setLoading(true);

      const formData = new FormData();

      files.forEach((file) => {

        formData.append(
          "documents",
          file
        );

      });

      const res = await API.post(
        "/upload",
        formData,
        {
          headers: {
            Authorization:
              `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      setTripData(res.data);

      toast.success(
        "Trip generated successfully"
      );

    } catch (error) {

      console.log(error);

      toast.error(
        "Upload failed"
      );

    } finally {

      setLoading(false);

    }

  };




  return (

    <div className="min-h-screen text-white px-6 py-12 relative">


      <div className="fixed inset-0 -z-10">

        <img
          src="https://images.unsplash.com/photo-1488646953014-85cb44e25828"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/80" />
      </div>
      <div className="max-w-7xl mx-auto">

        <button
          onClick={() => navigate("/dashboard")}
          className="
    fixed
    top-6
    right-6
    z-50
    flex
    items-center
    gap-2
    px-6
    py-3
    rounded-full
    bg-black/40
    backdrop-blur-2xl
    border
    border-white/20
    text-white
    font-semibold
    hover:bg-white
    hover:text-black
    hover:scale-105
    transition-all
    duration-300
  "
        >
          <span>←</span>
          <span>Back to Dashboard</span>
        </button>


        {/* HEADER */}

        <div className="mb-14">


          <p className="uppercase tracking-[0.3em] text-zinc-500 text-xs mb-4">
            AI TRAVEL PLANNER
          </p>

          <h1 className="text-5xl md:text-6xl font-black leading-tight">
            Upload
            <br />
            Your Trip
          </h1>

          <p className="text-zinc-400 text-lg mt-6 max-w-2xl">
            Upload flight tickets, hotel bookings,
            visas and travel documents. TRIPAI
            automatically generates your complete
            travel itinerary.
          </p>

        </div>

        {/* UPLOAD BOX */}

        <div className="border border-white/10 bg-white/5 rounded-[40px] p-10 mb-12">

          <input
            id="fileUpload"
            type="file"
            multiple
            onChange={handleFileChange}
            className="hidden"
          />

          <label
            htmlFor="fileUpload"
            className="
    flex flex-col
    items-center
    justify-center
    h-80
    border-2
    border-dashed
    border-white/20
    rounded-[40px]
    cursor-pointer
    bg-white/5
    backdrop-blur-xl
    hover:bg-white/10
    transition-all
    duration-300
"
          >
            <div className="text-7xl mb-6">
              ✈️
            </div>

            <h2 className="text-3xl font-bold">
              Upload Travel Documents
            </h2>

            <p className="text-zinc-400 mt-3">
              Flight Tickets, Hotel Bookings,
              Visa Documents & PDFs
            </p>

            <p className="text-zinc-500 mt-4 text-sm">
              Maximum 5 files
            </p>
          </label>

          {/* FILES */}
          <div className="grid md:grid-cols-2 gap-4 mt-8">
            {files.map((file, index) => (
              <div
                key={index}
                className="
            bg-zinc-900/80
            backdrop-blur-xl
            border
            border-white/10
            rounded-3xl
            p-5
            flex
            items-center
            justify-between
        "
              >
                <div>
                  <h4 className="font-semibold">
                    {file.name}
                  </h4>

                  <p className="text-zinc-500 text-sm">
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>

                <div className="text-2xl">
                  📄
                </div>
              </div>
            ))}
          </div>
          <button
            onClick={handleUpload}
            disabled={loading}
            className="
    mt-10
    w-full
    py-5
    rounded-3xl
    text-lg
    font-bold
    bg-white
    text-black
    hover:scale-[1.02]
    transition-all
    duration-300
    disabled:opacity-50
"
          >
            {loading
              ? "Generating AI Itinerary..."
              : "Generate AI Trip ✨"}
          </button>
        </div>






        {/* RESULT */}

        {
          tripData && (

            <div className="border border-white/10 bg-white/5 rounded-[40px] p-10">

              <h2 className="text-5xl font-black mb-8">

                {tripData.tripKey}

              </h2>




              {/* DOCUMENTS */}

              <div className="mb-10">

                <h3 className="text-2xl font-bold mb-6">
                  Uploaded Documents
                </h3>

                <div className="grid md:grid-cols-2 gap-4">

                  {
                    tripData.data.documents.map(
                      (doc, index) => (

                        <div
                          key={index}
                          className="border border-white/10 bg-zinc-900 rounded-3xl p-6"
                        >

                          <h4 className="font-bold text-xl">

                            {doc.fileName}

                          </h4>

                          <p className="text-zinc-500 mt-2">

                            {doc.fileType}

                          </p>

                        </div>

                      )
                    )
                  }

                </div>

              </div>






              {/* AI ITINERARY */}

              <div>

                <h3 className="text-2xl font-bold mb-6">
                  AI Itinerary
                </h3>

                <div className="border border-white/10 bg-zinc-900 rounded-3xl p-8 whitespace-pre-line text-zinc-300 leading-8">

                  {tripData.data.aiItinerary}

                </div>

              </div>

            </div>

          )
        }

      </div>

    </div>
  );
}

export default Upload;