import React, { useEffect } from "react";
import GetDataQuery from "../../common/getDataQuery";

const Hotel = () => {
    useEffect(() => {
        const fetchHotel = async () => {
            try {
                const result = await GetDataQuery.fetchGetLinks("hotels");
                console.log(result) 
            } catch (err) {
                console.log(err)
            }
        };

        fetchHotel();
    }, []);
};

export default Hotel;
