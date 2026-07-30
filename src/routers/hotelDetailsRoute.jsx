import Header from "../components/sections/header/headerRoute";
import Footer from "../components/sections/footer/footer";
import HotelDetails from "../components/hotel/hotelDetails";

const HotelDetailsRouter = () => {
    return (
        <>
            <Header />
            <HotelDetails />
            <Footer />
        </>
    );
};

export default HotelDetailsRouter;