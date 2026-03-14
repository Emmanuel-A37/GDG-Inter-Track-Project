import { useCallback, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowDown, ArrowRight, ChevronLeft, Navigation2 } from 'lucide-react';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const dummyRoutePreview = {
    id: 1,
    start: {
        name: 'Chapel',
        type: 'Start',
        image: '/assets/building1.png',
    },
    end: {
        name: 'Mech Building',
        type: 'End',
        image: '/assets/building2.jpg',
    },
};

const mapRouteToPreview = (routeData) => ({
    id: routeData?.id || dummyRoutePreview.id,
    start: {
        name:
            routeData?.start_building?.name ||
            routeData?.start_building ||
            dummyRoutePreview.start.name,
        type: 'Start',
        image: routeData?.start_building?.image_url || dummyRoutePreview.start.image,
    },
    end: {
        name:
            routeData?.end_building?.name ||
            routeData?.end_building ||
            dummyRoutePreview.end.name,
        type: 'End',
        image: routeData?.end_building?.image_url || dummyRoutePreview.end.image,
    },
});

const RoutePreview = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [routePreview, setRoutePreview] = useState(dummyRoutePreview);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchRoutePreview = useCallback(async (routeId) => {
        setLoading(true);
        setError(null);

        try {
            // Groundwork for backend integration:
            // 1) Replace this with an API request when the endpoint is ready.
            // 2) Map response payload to preview card shape using mapRouteToPreview.
            // Example:
            // const response = await api.get(`/routes/${routeId}`);
            // if (response.data?.success) {
            //     setRoutePreview(mapRouteToPreview(response.data.data));
            //     return;
            // }

            const fallbackRoute = {
                ...dummyRoutePreview,
                id: Number(routeId) || dummyRoutePreview.id,
            };
            setRoutePreview(mapRouteToPreview(fallbackRoute));
        } catch (err) {
            console.error('Error fetching route preview:', err);
            setError('Failed to load route preview.');
            setRoutePreview(dummyRoutePreview);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchRoutePreview(id);
    }, [id, fetchRoutePreview]);

    return (
        <div className="min-h-screen bg-[#F6F7F8] flex flex-col">
            <header className="bg-[#F6F7F8] border-b border-[#D6E7FF] px-4 pt-3 pb-3">
                <div className="flex items-center justify-between">
                    <button
                        onClick={() => navigate(-1)}
                        className="text-[#137FEC]"
                        aria-label="Go back"
                    >
                        <ChevronLeft className="w-6 h-6" />
                    </button>
                    <h1 className="text-[25px] font-semibold text-[#1E1E1E] leading-none">Route Preview</h1>
                    <div className="w-6" />
                </div>
            </header>

            <main className="px-4 py-10 md:py-10 md:mt-12 flex-1 flex flex-col">
                {loading && (
                    <div className="flex flex-col items-center justify-center mt-16 gap-3">
                        <LoadingSpinner />
                        <p className="text-gray-500 font-medium">Loading route preview...</p>
                    </div>
                )}

                {error && (
                    <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-4 text-center">
                        {error}
                    </div>
                )}

                {!loading && !error && routePreview && (
                    <div className="h-full min-h-full flex flex-col">
                        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-4 md:gap-14">
                            <div className="bg-white rounded-2xl overflow-hidden border border-[#D8DEE8] shadow-sm">
                                <img
                                    src={routePreview.start.image}
                                    alt={routePreview.start.name}
                                    className="w-full h-44 md:h-56 object-cover"
                                />
                                <div className="bg-white px-4 py-3 md:py-4">
                                    <span className="inline-flex items-center rounded-full bg-[#E9F3FF] text-[#137FEC] text-xs font-semibold px-2 py-0.5">
                                        {routePreview.start.type}
                                    </span>
                                    <p className="text-lg md:text-2xl leading-tight font-bold text-[#1C273A] mt-1 md:mt-2">
                                        {routePreview.start.name}
                                    </p>
                                </div>
                            </div>

                            <div className="w-11 h-11 rounded-full bg-white border border-[#D8DEE8] flex items-center justify-center shrink-0 justify-self-center md:justify-self-auto">
                                <ArrowDown className="w-5 h-5 mx-auto text-[#137FEC] md:hidden" />
                                <ArrowRight className="hidden md:block w-5 h-5 text-[#137FEC]" />
                            </div>

                            <div className="bg-white rounded-2xl overflow-hidden border border-[#D8DEE8] shadow-sm">
                                <img
                                    src={routePreview.end.image}
                                    alt={routePreview.end.name}
                                    className="w-full h-44 md:h-56 object-cover"
                                />
                                <div className="bg-white px-4 py-3 md:py-4">
                                    <span className="inline-flex items-center rounded-full bg-[#E9F3FF] text-[#137FEC] text-xs font-semibold px-2 py-0.5">
                                        {routePreview.end.type}
                                    </span>
                                    <p className="text-lg md:text-2xl leading-tight font-bold text-[#1C273A] mt-1 md:mt-2">
                                        {routePreview.end.name}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-auto pt-12">
                            <button
                                className="w-full bg-[#137FEC] md:mt-8 text-white font-semibold py-4 rounded-md flex items-center justify-center gap-2"
                                type="button"
                                onClick={() => navigate(`/route-navigation/${routePreview.id}`)}
                            >
                                <span>Start Navigation</span>
                                <Navigation2 className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default RoutePreview;