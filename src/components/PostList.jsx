import PostCard from './PostCard.jsx';

const PostList = ({ posts = [] }) => {
  if (!posts.length) {
    return (
      <div className="rounded-xl border border-white/5 bg-black/40 p-10 text-center text-gray-400">
        No posts found.
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <PostCard key={post?.id ?? post?.slug} post={post} />
      ))}
    </div>
  );
};

export default PostList;

