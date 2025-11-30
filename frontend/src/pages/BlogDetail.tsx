import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

interface Comment {
    id: number;
    content: string;
    author: { username: string };
    createdAt: string;
}

interface Post {
    id: number;
    title: string;
    content: string;
    author: { username: string };
    createdAt: string;
    comments: Comment[];
}

const BlogDetail = () => {
    const { id } = useParams<{ id: string }>();
    const [post, setPost] = useState<Post | null>(null);
    const [comment, setComment] = useState('');
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        fetchPost();
    }, [id]);

    const fetchPost = () => {
        api.get(`/posts/${id}`).then((res) => setPost(res.data));
    };

    const handleCommentSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!comment.trim()) return;
        try {
            await api.post(`/posts/${id}/comments`, { content: comment });
            setComment('');
            fetchPost();
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async () => {
        if (window.confirm('Are you sure you want to delete this post?')) {
            try {
                await api.delete(`/posts/${id}`);
                navigate('/');
            } catch (err) {
                console.error(err);
            }
        }
    };

    if (!post) return <div>Loading...</div>;

    return (
        <div className="container mx-auto p-4">
            <div className="bg-white p-6 rounded-lg shadow-md mb-6">
                <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
                <p className="text-gray-600 mb-6">By {post.author.username} on {new Date(post.createdAt).toLocaleDateString()}</p>
                <div className="prose max-w-none mb-6">
                    {post.content.split('\n').map((p, i) => <p key={i} className="mb-4">{p}</p>)}
                </div>

                {user && user.username === post.author.username && (
                    <div className="flex space-x-4">
                        <button onClick={() => navigate(`/edit/${post.id}`)} className="bg-yellow-500 text-white px-4 py-2 rounded">Edit</button>
                        <button onClick={handleDelete} className="bg-red-500 text-white px-4 py-2 rounded">Delete</button>
                    </div>
                )}
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-2xl font-bold mb-4">Comments</h3>
                <div className="space-y-4 mb-6">
                    {post.comments && post.comments.map((c) => (
                        <div key={c.id} className="border-b pb-2">
                            <p className="font-bold">{c.author.username}</p>
                            <p>{c.content}</p>
                            <p className="text-xs text-gray-500">{new Date(c.createdAt).toLocaleString()}</p>
                        </div>
                    ))}
                </div>

                {user ? (
                    <form onSubmit={handleCommentSubmit}>
                        <textarea
                            className="w-full p-2 border rounded mb-2"
                            placeholder="Add a comment..."
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                        />
                        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">Post Comment</button>
                    </form>
                ) : (
                    <p>Please login to comment.</p>
                )}
            </div>
        </div>
    );
};

export default BlogDetail;
