class GetDataQuery {
    static async fetch(url) {
        try {
            const options = {  
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer ' + localStorage.getItem('token') // Include JWT token
                }
            };
            const response = await fetch(url, options);  
            if (!response.ok) {
                throw new Error(`${response.status} ${response.statusText}`); // Improved error message  
            }  
            const data = await response.json();
            return data;
        } catch (error) {

            throw error;
        }
    }

    static async fetchGetLinks(path) {
        const apiUrl = import.meta.env.VITE_REACT_APP_DATABASE_PORT;
        const result = await GetDataQuery.fetch(`http://localhost:${apiUrl}/${path}`);
        return result;
    }
}

export default GetDataQuery;