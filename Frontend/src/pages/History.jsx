import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";


function History() {

  const [trips, setTrips] = useState([]);

  const [loading, setLoading] = useState(true);




  const fetchTrips = async () => {

    try {

      const res = await API.get(
        "/upload/my-documents",
        {
          headers: {
            Authorization:
              `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      const tripsObject =
        res.data?.trips || {};

      const tripsArray =
        Object.entries(tripsObject).map(
          ([tripKey, tripValue]) => ({

            tripKey,

            ...tripValue,

          })
        );

      setTrips(tripsArray);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }

  };





  useEffect(() => {

    fetchTrips();

  }, []);






  return (

    <div className="min-h-screen bg-black text-white px-6 py-12">
      <Navbar />

      <div className="max-w-7xl mx-auto">


        {/* HEADER */}

        <div className="mb-14">


          <p className="uppercase tracking-[0.3em] text-zinc-500 text-xs mb-4">
            PREVIOUS TRIPS
          </p>

          <h1 className="text-6xl md:text-8xl font-black leading-none">
            Trip
            <br />
            History
          </h1>

        </div>


        {/* LOADING */}

        {
          loading && (

            <h2 className="text-3xl font-bold">
              Loading Trips...
            </h2>

          )
        }

        {/* EMPTY */}

        {
          !loading && trips.length === 0 && (

            <div className="border border-white/10 bg-white/5 rounded-[40px] p-16 text-center">

              <h2 className="text-5xl font-black">
                No Trips Found
              </h2>

              <p className="text-zinc-500 mt-5">
                Upload documents to create your first trip
              </p>

            </div>

          )
        }


        {/* TRIPS */}

        <div className="space-y-8">

          {
            trips.map((trip) => (

              <div
                key={trip.tripKey}
                className="border border-white/10 bg-white/5 rounded-[40px] p-10"
              >

                {/* TOP */}

                <div className="flex items-center justify-between mb-8">

                  <div>

                    <h2 className="text-4xl font-black">

                      {trip.tripKey}

                    </h2>

                    <p className="text-zinc-500 mt-2">

                      {
                        trip.documents?.length
                      } Documents

                    </p>

                  </div>

                </div>

                {/* DOCUMENTS */}

                <div className="grid md:grid-cols-2 gap-4 mb-10">

                  {
                    trip.documents?.map(
                      (doc, index) => (

                        <div
                          key={index}
                          className="bg-zinc-900 border border-white/10 rounded-3xl p-5"
                        >

                          <h3 className="font-bold text-lg">

                            {doc.fileName}

                          </h3>

                          <p className="text-zinc-500 mt-2">

                            {doc.fileType}

                          </p>

                        </div>

                      )
                    )
                  }

                </div>







                {/* ITINERARY */}

                <div className="bg-zinc-900 border border-white/10 rounded-3xl p-8 whitespace-pre-line text-zinc-300 leading-8">

                  {trip.aiItinerary}

                </div>

              </div>

            ))
          }

        </div>

      </div>

    </div>
  );
}

export default History;