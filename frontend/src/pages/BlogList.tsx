import { useEffect, useState } from 'react';
import api from '../services/api';
import { Link } from 'react-router-dom';

interface Post {
    id: number;
    title: string;
    content: string;
    author: { username: string };
    createdAt: string;
}

const BlogList = () => {
    const [posts, setPosts] = useState<Post[]>([]);

    useEffect(() => {
        api.get('/posts').then((res) => setPosts(res.data));
    }, []);

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold mb-6">Latest Posts</h1>
            <div className="grid gap-6">
                {posts.map((post) => (
                    <div key={post.id} className="bg-white p-6 rounded-lg shadow-md">
                        <h2 className="text-2xl font-bold mb-2">
                            <Link to={`/posts/${post.id}`} className="hover:text-blue-500">
                                {post.title}
                            </Link>
                        </h2>
                        <p className="text-gray-600 mb-4">By {post.author.username} on {new Date(post.createdAt).toLocaleDateString()}</p>
                        <p className="text-gray-700">{post.content.substring(0, 150)}...</p>
                        <Link to={`/posts/${post.id}`} className="text-blue-500 mt-4 inline-block hover:underline">
                            Read more
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default BlogList;
