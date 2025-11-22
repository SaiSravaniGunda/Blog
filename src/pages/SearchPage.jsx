import { useSearchParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getPostsByTag } from '../services/api.js';
import Loader from '../components/Loader.jsx';
import PostList from '../components/PostList.jsx';
import BackButton from '../components/BackButton.jsx';

const SearchPage = () => {
  const [params] = useSearchParams();
  const tag = params.get("tag") || "";
  
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!tag) return;

    setLoading(true);
    getPostsByTag(tag)
      .then((data) => setPosts(data))
      .finally(() => setLoading(false));
  }, [tag]);

  return (
    <section className="space-y-8">
      {/* Back button */}
      <BackButton />

      {/* Header */}
      <h1 className="text-3xl font-bold text-orange-400">
        Results for “{tag}”
      </h1>

      {loading && <Loader />}

      {!loading && posts.length === 0 && (
        <p className="text-gray-400">No posts found with this tag.</p>
      )}

      {!loading && posts.length > 0 && <PostList posts={posts} />}
    </section>
  );
};

export default SearchPage;
