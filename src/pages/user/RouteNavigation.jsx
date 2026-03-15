import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Check, ChevronLeft } from "lucide-react";
import api from "../../utils/api";
import { useCallback, useEffect } from "react";

const RouteNavigation = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  // Groundwork for API integration: replace this with route-step data from backend.
  //   const steps = useMemo(
  //     () => [
  //       {
  //         id: 1,
  //         placeName: "ALDC Building",
  //         instruction: "Walk to ALDC building",
  //         image: "/assets/building1.png",
  //       },
  //       {
  //         id: 2,
  //         placeName: "Library Walkway",
  //         instruction: "Continue straight past the library walkway",
  //         image: "/assets/building1.png",
  //       },
  //       {
  //         id: 3,
  //         placeName: "Engineering Junction",
  //         instruction: "Turn right at the engineering junction",
  //         image: "/assets/building1.png",
  //       },
  //       {
  //         id: 4,
  //         placeName: "University Chapel",
  //         instruction: "You have arrived at University Chapel",
  //         image: "/assets/building2.jpg",
  //       },
  //     ],
  //     [],
  //   );

  //   const currentStep = steps[currentStepIndex];
  //   const isFirstStep = currentStepIndex === 0;
  //   const isLastStep = currentStepIndex === steps.length - 1;

  const [steps, setSteps] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const mapSteps = (routeData) => {
    return routeData.steps.map((step) => ({
      id: step.step_number,
      placeName: routeData.end_building.name,
      instruction: step.instruction,
      image: step.image_url || "/assets/building1.png",
    }));
  };
  const fetchRouteDetails = useCallback(async (id) => {
    if (!id) return;
    setLoading(true);
    setError(null);
    try {
      const response = await api.get(`/routes/${id}`);
      if (response.data.success) {
        const mappedSteps = mapSteps(response.data.data);
        setSteps(mappedSteps);
      }
    } catch (err) {
      console.error("Error fetching route details:", err);
      setError(err.response?.data?.message || "Failed to load route details");
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    setCurrentStepIndex(0)
    fetchRouteDetails(id);
  }, [id, fetchRouteDetails]);

  const currentStep = steps[currentStepIndex];
  const isFirstStep = currentStepIndex === 0;
  const isLastStep = currentStepIndex === steps.length - 1;

  const goToPrevious = () => {
    if (!isFirstStep) {
      setCurrentStepIndex((prev) => prev - 1);
    }
  };

  const goToNext = () => {
    if (!isLastStep) {
      setCurrentStepIndex((prev) => prev + 1);
    }
  };
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Loading route...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen text-red-500">
        {error}
      </div>
    );
  }

  if (!steps.length) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>No navigation steps found.</p>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-[#F6F7F8] flex flex-col">
      {!isLastStep && (
        <header className="bg-[#F6F7F8] border-b border-[#D6E7FF] px-4 pt-3 pb-3">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate(-1)}
              className="text-[#137FEC]"
              aria-label="Go back"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <h1 className="text-xl md:text-2xl font-semibold text-[#1E1E1E] leading-none text-center">
              {currentStep.placeName}
            </h1>
            <div className="w-6" />
          </div>
        </header>
      )}

      <main className="px-4 py-6 md:py-8 flex-1 flex flex-col">
        {isLastStep ? (
          <>
            <div className="flex flex-col items-center mt-2 md:mt-4">
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#137FEC] flex items-center justify-center">
                <Check className="w-6 h-6 md:w-7 md:h-7 text-white" />
              </div>
              <h2 className="text-2xl md:text-4xl font-bold text-[#111827] mt-2 text-center">
                You have arrived
              </h2>
            </div>

            <div className="mt-5 md:mt-6 bg-white rounded-xl overflow-hidden border border-[#D8DEE8] shadow-sm">
              <img
                src={currentStep.image}
                alt={currentStep.placeName}
                className="w-full h-56 md:h-80 object-cover"
              />
              <div className="bg-[#4A86E8] px-4 py-3">
                <p className="text-center text-xl md:text-3xl font-bold text-white leading-tight">
                  {currentStep.placeName}
                </p>
              </div>
            </div>

            <div className="mt-auto pt-6 pb-1">
              <button
                className="w-full bg-[#137FEC] text-white font-semibold py-3 rounded-md"
                type="button"
                onClick={() => navigate("/home")}
              >
                Back to Home
              </button>
            </div>
          </>
        ) : (
          <>
            <p className="text-center text-sm text-gray-500 font-semibold mb-5">
              Step {currentStepIndex + 1} of {steps.length}
            </p>

            <div className="bg-white rounded-xl overflow-hidden border border-[#D8DEE8] shadow-sm">
              <img
                src={currentStep.image}
                alt={currentStep.placeName}
                className="w-full h-64 md:h-96 object-cover"
              />
            </div>

            <h2 className="text-center text-3xl md:text-[44px] leading-tight font-bold text-[#111827] mt-6 md:mt-8">
              {currentStep.instruction}
            </h2>

            <div className="mt-auto pt-8 pb-2">
              {currentStepIndex >= 1 ? (
                <div className="grid grid-cols-2 gap-3">
                  <button
                    className="w-full bg-white border border-[#C7D2E5] text-[#1E293B] font-semibold py-3 rounded-md"
                    type="button"
                    onClick={goToPrevious}
                  >
                    Previous
                  </button>
                  <button
                    className="w-full bg-[#137FEC] text-white font-semibold py-3 rounded-md"
                    type="button"
                    onClick={goToNext}
                  >
                    Next
                  </button>
                </div>
              ) : (
                <button
                  className="w-full bg-[#137FEC] text-white font-semibold py-3 rounded-md"
                  type="button"
                  onClick={goToNext}
                >
                  Next
                </button>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default RouteNavigation;
