import { useEffect, useState } from "react";
import PostList from "../components/PostList.jsx";
import Loader from "../components/Loader.jsx";
import { getPosts } from "../services/api.js";

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const data = await getPosts();
        if (mounted) {
          setPosts(data);
          setError(null);
        }
      } catch (err) {
        if (mounted) setError(err.message ?? "Unable to load posts");
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchPosts();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <section className="space-y-10">
      <div className="rounded-2xl border border-orange-500/20 bg-gradient-to-br from-orange-500/10 via-black to-black p-8 shadow-glow">
        <p className="text-sm uppercase tracking-widest text-orange-300">
          Inspiring Ideas, Sharp Insights
        </p>

        <h1 className="mt-4 text-4xl font-bold text-white sm:text-5xl">
          Discover stories that shape the future of technology.
        </h1>

        <p className="mt-4 max-w-2xl text-lg text-gray-300">
          Dive into curated articles on web development, innovation, design
          thinking, and modern digital experiences.
        </p>
      </div>

      {loading && <Loader />}
      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-6 text-red-200">
          {error}
        </div>
      )}
      {!loading && !error && <PostList posts={posts} />}
    </section>
  );
};

export default Home;
