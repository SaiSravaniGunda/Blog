import { Link } from 'react-router-dom';
import { getMediaUrl } from '../services/api.js';
import { getExcerpt } from '../utils/post.js';

const PostCard = ({ post }) => {
  const imageUrl = getMediaUrl(post?.coverImage?.url);
  const tags = Array.isArray(post?.tags) ? post.tags : [];

  return (
    <Link
      to={`/post/${post?.slug}`}
      className="group flex flex-col rounded-xl border border-white/5 bg-gradient-to-b from-gray-900/80 to-black/90 p-4 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-glow"
    >
      <div className="overflow-hidden rounded-lg bg-gray-800/50">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={post?.title ?? 'Post cover'}
            className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex h-48 w-full items-center justify-center bg-gradient-to-br from-gray-800 to-black text-gray-500">
            No image
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        <div className="text-sm uppercase tracking-wide text-orange-400">
          {post?.category?.name ?? 'Uncategorized'}
        </div>
        <h3 className="mt-2 text-2xl font-bold text-orange-300 group-hover:text-white">
          {post?.title}
        </h3>
        <p className="mt-3 flex-1 text-sm text-gray-300">
          {getExcerpt(post?.content, 170) || 'Dive into the full story.'}
        </p>

        {tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag.name}
                className="rounded-full bg-orange-500/10 px-3 py-1 text-xs font-semibold text-orange-300"
              >
                #{tag.name}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
};

export default PostCard;

