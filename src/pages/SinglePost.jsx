import { useEffect, useState, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import Loader from '../components/Loader.jsx';
import BackButton from '../components/BackButton.jsx';
import { getPostBySlug, getMediaUrl } from '../services/api.js';

const getNodeText = (node) => {
  if (!node) return '';
  if (typeof node === 'string') return node;
  if (Array.isArray(node)) return node.map(getNodeText).join(' ');
  if (node.text) return node.text;
  if (node.children) return node.children.map(getNodeText).join(' ');
  return '';
};

const normalizeContent = (content) => {
  if (!content) return [];
  if (typeof content === 'string')
    return [{ type: 'html', html: content }];
  if (Array.isArray(content)) return content;
  if (content?.document) return Array.isArray(content.document) ? content.document : [content.document];
  if (content?.body) return [{ type: 'html', html: content.body }];
  return [content];
};

const renderBlock = (block, index) => {
  if (!block) return null;
  if (block.type === 'html') {
    return (
      <div
        key={`html-${index}`}
        className="prose prose-invert max-w-none prose-headings:text-orange-300 prose-strong:text-white prose-a:text-orange-400"
        dangerouslySetInnerHTML={{ __html: block.html }}
      />
    );
  }

  const type = block.type || block.__component || 'paragraph';
  const text = getNodeText(block);

  if (type.includes('heading')) {
    const level = block.level ?? parseInt(type.match(/\d+/)?.[0] ?? '2', 10);
    const headingClass =
      level <= 2 ? 'text-4xl' : level === 3 ? 'text-3xl' : 'text-2xl';
    const HeadingTag = level <= 6 ? `h${level}` : 'h2';
    return (
      <HeadingTag
        key={`${type}-${index}`}
        className={`${headingClass} font-bold text-orange-300`}
      >
        {text}
      </HeadingTag>
    );
  }

  if (type.includes('quote')) {
    return (
      <blockquote
        key={`${type}-${index}`}
        className="border-l-4 border-orange-400/70 pl-4 text-lg italic text-gray-200"
      >
        {text}
      </blockquote>
    );
  }

  if (type.includes('list')) {
    const items = (block.children ?? []).map((child, idx) => (
      <li key={`item-${idx}`} className="pl-2 text-gray-200">
        {getNodeText(child)}
      </li>
    ));

    const ListTag = type.includes('ordered') ? 'ol' : 'ul';
    return (
      <ListTag key={`${type}-${index}`} className="ml-6 list-disc space-y-2 text-gray-200">
        {items}
      </ListTag>
    );
  }

  return (
    <p key={`${type}-${index}`} className="text-lg leading-relaxed text-gray-200">
      {text}
    </p>
  );
};

const SinglePost = () => {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    const fetchPost = async () => {
      try {
        setLoading(true);
        const data = await getPostBySlug(slug);
        if (mounted) {
          setPost(data);
          setError(null);
        }
      } catch (err) {
        if (mounted) setError(err.message ?? 'Unable to load this post.');
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchPost();
    return () => {
      mounted = false;
    };
  }, [slug]);

  const imageUrl = getMediaUrl(post?.coverImage?.url);
  const contentBlocks = useMemo(() => normalizeContent(post?.content), [post?.content]);

  if (loading) return <Loader />;
  if (error)
    return (
      <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-6 text-red-200">
        {error}
      </div>
    );

  if (!post) {
    return (
      <div className="rounded-xl border border-white/10 bg-black/40 p-6 text-center text-gray-300">
        Post not found.
      </div>
    );
  }

  return (
    <article className="space-y-8">
      <BackButton />
      <div className="overflow-hidden rounded-2xl border border-white/5 bg-black/60 shadow-glow">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={post?.title ?? 'Post cover'}
            className="h-[420px] w-full object-cover"
          />
        ) : (
          <div className="flex h-[300px] w-full items-center justify-center bg-gradient-to-br from-gray-800 to-black text-gray-500">
            No cover image
          </div>
        )}
      </div>

      <div className="space-y-4">
        <div className="text-sm uppercase tracking-[0.3em] text-orange-300">
          {post?.category?.name ?? 'Uncategorized'}
        </div>
        <h1 className="text-4xl font-bold text-white sm:text-5xl">{post?.title}</h1>
        {Array.isArray(post?.tags) && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-3">
            {post.tags.map((tag) => (
              <span
                key={tag.name}
                className="rounded-full border border-orange-400/30 px-4 py-1 text-sm text-orange-200"
              >
                #{tag.name}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="space-y-6 rounded-2xl border border-white/5 bg-black/40 p-8">
        {contentBlocks.length
          ? contentBlocks.map((block, index) => renderBlock(block, index))
          : (
            <p className="text-gray-300">
              This story is coming soon. Check back later!
            </p>
            )}
      </div>
    </article>
  );
};

export default SinglePost;

