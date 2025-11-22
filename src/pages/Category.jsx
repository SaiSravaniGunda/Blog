import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Loader from '../components/Loader.jsx';
import PostList from '../components/PostList.jsx';
import BackButton from '../components/BackButton.jsx';
import { getPostsByCategory } from '../services/api.js';

const Category = () => {
  const { categoryName } = useParams();
  const readableName = decodeURIComponent(categoryName ?? '');
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const data = await getPostsByCategory(readableName);
        if (mounted) {
          setPosts(data);
          setError(null);
        }
      } catch (err) {
        if (mounted) setError(err.message ?? 'Unable to load this category.');
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchPosts();
    return () => {
      mounted = false;
    };
  }, [readableName]);

  return (
    <section className="space-y-8">
      <BackButton label="Back to home" />

      <div className="rounded-2xl border border-orange-500/30 bg-gradient-to-r from-orange-500/10 via-black to-black p-8 shadow-glow">
        <p className="text-sm uppercase tracking-[0.4em] text-orange-300">Category</p>
        <h1 className="mt-4 text-4xl font-bold text-white sm:text-5xl">{readableName}</h1>
        <p className="mt-3 max-w-2xl text-gray-300">
          Stories curated for the {readableName} space. Filtered directly from Strapi so you only see what
          matters most.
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

export default Category;

