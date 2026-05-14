import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
    const [user, setUser] = useState(null);
    useEffect(() => {
        const fetchUser = async () => {
            try {
                const token = localStorage.getItem("token");
                const res = await axios.get(
                    "http://localhost:3000/api/auth/me",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );
                setUser(res.data);

            } catch (error) {

                console.log(error.response.data);

            }

        };

        fetchUser();

    }, []);

    return (

        <div className="top-30 bg-gray-500 h-[100vh] absolute top-30">

            <h1>Dashboard</h1>

            {
                user && (
                    <div>

                        <h2>{user.name}</h2>

                        <p>{user.email}</p>

                    </div>
                )
            }

        </div>

    );

}

export default Dashboard;