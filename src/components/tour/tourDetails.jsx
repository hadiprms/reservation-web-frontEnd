import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import GetDataQuery from "../../common/getDataQuery";
import "../../styles/tourDetails.css";

const TourDetails = () => {

    const { id } = useParams();

    const [tour, setTour] = useState(null);
    const [selectedImage, setSelectedImage] = useState("");
    const [persons, setPersons] = useState(1);
    const [error, setError] = useState("");

    useEffect(() => {

        const fetchTour = async () => {

            try {

                const result =
                    await GetDataQuery.fetchGetLinks(`tour/${id}`);

                setTour(result);

                if(result.images && result.images.length > 0){

                    setSelectedImage(result.images[0]);
                }

            } catch(err){
                console.error(err);
                setError("Failed to load tour");
            }
        };

        fetchTour();

    }, [id]);



    if(error){
        return <h2>{error}</h2>;
    }


    if(!tour){
        return <h2>Loading...</h2>;
    }

    const totalPrice = tour.price * persons;

    return (

        <div className="tour-details">

            <h1 className="tour-title">
                {tour.origin} To {tour.destination}
            </h1>

            <div className="tour-top">

                {/* Gallery */}

                <div className="tour-gallery">

                    <img
                        src={selectedImage}
                        alt={`${tour.origin} to ${tour.destination}`}
                        className="main-image"
                    />

                    <div className="thumbnail-gallery">

                        {
                            tour.images?.map((img,index)=>(

                                <img
                                    key={index}
                                    src={img}
                                    alt={`Tour ${index + 1}`}

                                    className={
                                        selectedImage === img
                                        ? "thumbnail active"
                                        : "thumbnail"
                                    }

                                    onClick={()=>
                                        setSelectedImage(img)
                                    }
                                />
                            ))
                        }
                    </div>

                </div>

                {/* Booking */}

                <div className="booking-box">

                    <h2>${tour.price}</h2>

                    <p>Per person</p>

                    <div className="person-selector">

                        <h4>Travelers</h4>

                        <button

                            onClick={() =>
                                setPersons(
                                    Math.max(
                                        1,
                                        persons - 1
                                    )
                                )
                            }

                        >
                            -
                        </button>
                        
                        <span>{persons}</span>

                        <button

                            onClick={() =>
                                setPersons(
                                    Math.min(
                                        tour.capacity,
                                        persons + 1
                                    )
                                )
                            }

                        >

                            +

                        </button>

                    </div>

                    <div className="tour-date">

                        <h4>Tour Schedule</h4>

                        <p>
                            Start:
                            {" "}
                            {
                                new Date(
                                    tour.timeToGo
                                ).toLocaleString()
                            }
                        </p>

                        <p>
                            Return:
                            {" "}
                            {
                                new Date(
                                    tour.timeToBack
                                ).toLocaleString()
                            }
                        </p>
                    </div>

                    <hr/>

                    <div className="total-price">

                        <h3>Total</h3>

                        <h2>${totalPrice}</h2>

                    </div>

                    <button className="reserve-btn">Reserve Now</button>

                </div>

            </div>

            <div className="tour-description">

                <h2>Description</h2>

                <p>{tour.description}</p>

            </div>

        </div>
    );
};

export default TourDetails;