
import { useEffect, useState } from "react";

function AdminDashboard({ onLogout }) {

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem("adminToken");

        fetch(`${import.meta.env.VITE_API_URL}/api/admin/users`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Unable to fetch users");
                }
                return response.json();
            })
            .then((data) => {
                setUsers(data.users);
                setLoading(false);
            })
            .catch((error) => {
                console.log("Error:", error);
                setLoading(false);
            });
    }, []);

    return (
        <section id="admin-dashboard">

            <h2>Admin Dashboard</h2>

            <button onClick={onLogout}>
                Logout
            </button>

            <h3>Registered Members</h3>

            {loading ? (
                <p>Loading users...</p>
            ) : users.length === 0 ? (
                <p>No registered users found.</p>
            ) : (

                <div className="table-container">

                    <table>

                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>Age</th>
                                <th>Gender</th>
                                <th>Goal</th>
                                <th>Height</th>
                                <th>Weight</th>
                                <th>Experience</th>
                                <th>Contact</th>
                                <th>Plan Duration</th>
                                <th>Start Date</th>
                                <th>End Date</th>
                            </tr>
                        </thead>

                        <tbody>

                            {users.map((user) => (

                                <tr key={user.id}>

                                    <td>{user.id}</td>
                                    <td>{user.full_name}</td>
                                    <td>{user.email}</td>
                                    <td>{user.phone}</td>
                                    <td>{user.age}</td>
                                    <td>{user.gender}</td>
                                    <td>{user.height}</td>
                                    <td>{user.weight}</td>
                                    <td>{user.fitness_goal}</td>
                                    <td>{user.experience}</td>
                                    <td>
                                        <a href={`tel:${user.phone}`}>Call</a>
                                        <a href={`mailto:${user.email}`}>Email</a>
                                    </td>
                                    <td>{user.duration || "No Plan"}</td>
                                    <td>{user.start_date ? new Date(user.start_date).toLocaleDateString() : "-"}</td>
                                    <td>{user.end_date ? new Date(user.end_date).toLocaleDateString() : "-"}</td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            )}

        </section>
    );
}

export default AdminDashboard;
