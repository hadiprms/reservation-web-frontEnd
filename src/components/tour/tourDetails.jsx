import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import GetDataQuery from "../../common/getDataQuery";
import "../../styles/tourDetails.css"

const TourDetails = () => {

    const { id } = useParams();

    const [tour, setTour] = useState(null);

    const [selectedImage, setSelectedImage] = useState("");

    useEffect(() => {

        const fetchTour = async () => {

            const result =
                await GetDataQuery.fetchGetLinks(`tour/${id}`);

            setTour(result);

            if (result.images.length > 0) {
                setSelectedImage(result.images[0]);
            }

        };

        fetchTour();

    }, [id]);

    if (!tour) return <h2>Loading...</h2>;

    return (
        <div className="tour-details">

            <h1 className="tour-title">
                {tour.origin} To {tour.destination}
            </h1>

            <div className="tour-top">

                <div className="tour-gallery">
                    <img
                        src={selectedImage}
                        alt={tour.title}
                        className="main-image"
                    />
                </div>

                <div className="thumbnail-gallery">

    {tour.images.map((img, index) => (

        <img
            key={index}
            src={img}
            alt={`Tour ${index}`}
            className={
                selectedImage === img
                    ? "thumbnail active"
                    : "thumbnail"
            }
            onClick={() => setSelectedImage(img)}
        />

    ))}

</div>

                <div className="booking-card">
                    <h2>${tour.price}</h2>

                    <p>per person</p>

                    <button>Reserve</button>
                </div>

            </div>

            <div className="tour-description">
                <h2>Description</h2>

                <p>

                    {tour.description}

                </p>
            </div>

        </div>
    );

};

export default TourDetails;