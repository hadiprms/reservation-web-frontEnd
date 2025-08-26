import React, { useEffect } from "react";
import GetDataQuery from "../../common/getDataQuery";

const RoleRequests = () => {
    useEffect(() => {
        const fetchRoleRequests = async () => {
            try {
                const result = await GetDataQuery.fetchGetLinks("admin/role-requests");
                console.log(result) 
            } catch (err) {
                console.log(err)
            }
        };

        fetchRoleRequests();
    }, []);
};

export default RoleRequests;
