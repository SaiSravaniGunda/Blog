const flattenBlock = (block) => {
  if (!block) return '';
  if (typeof block === 'string') return block;
  if (Array.isArray(block)) return block.map(flattenBlock).join(' ');
  if (block?.text) return block.text;
  if (block?.children) return block.children.map(flattenBlock).join(' ');
  return '';
};

export const toPlainText = (content) => {
  if (!content) return '';
  if (typeof content === 'string') return content;
  if (Array.isArray(content)) return content.map(flattenBlock).join(' ');
  if (typeof content === 'object') return flattenBlock(content);
  return '';
};

export const getExcerpt = (content, limit = 150) => {
  const text = toPlainText(content).trim();
  if (!text) return '';
  if (text.length <= limit) return text;
  return `${text.slice(0, limit).trim()}...`;
};

