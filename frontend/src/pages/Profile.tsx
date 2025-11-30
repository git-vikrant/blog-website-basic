import { useAuth } from '../context/AuthContext';

const Profile = () => {
    const { user } = useAuth();

    if (!user) return <div>Please login.</div>;

    return (
        <div className="container mx-auto p-4">
            <div className="bg-white p-6 rounded-lg shadow-md">
                <h1 className="text-3xl font-bold mb-4">Profile</h1>
                <p><strong>Username:</strong> {user.username}</p>
            </div>
        </div>
    );
};

export default Profile;
