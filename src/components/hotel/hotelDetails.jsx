import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import GetDataQuery from "../../common/getDataQuery";

const HotelDetails = () => {
    const { id } = useParams();

    const [hotel, setHotel] = useState(null);

    useEffect(() => {
        const fetchHotel = async () => {
            const result = await GetDataQuery.fetchGetLinks(`hotel/${id}`);
            setHotel(result);
        };

        fetchHotel();
    }, [id]);

    if (!hotel) return <p>Loading...</p>;

    return (
        <div>
            <h1>{hotel.hotelName}</h1>

            <p>{hotel.description}</p>

            <p>Price: ${hotel.price}</p>

            <p>Address: {hotel.adress}</p>
        </div>
    );
};

export default HotelDetails;