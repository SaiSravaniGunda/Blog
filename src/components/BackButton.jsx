import { useNavigate } from 'react-router-dom';

const BackButton = ({ label = 'Back to posts' }) => {
  const navigate = useNavigate();
  return (
    <button
      type="button"
      onClick={() => navigate(-1)}
      className="inline-flex items-center gap-2 rounded-xl border border-orange-400 px-4 py-2 text-sm font-semibold text-orange-300 transition hover:-translate-y-0.5 hover:bg-orange-500/10 hover:text-white"
    >
      <span aria-hidden="true">&larr;</span>
      {label}
    </button>
  );
};

export default BackButton;

