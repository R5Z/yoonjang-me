import fs from 'fs';
import path from 'path';
import fm from 'front-matter';

const dir = path.join(process.cwd(), 'content/posts');

function clean(text) {
  return text
    .replace(/<[^>]+>/g, ' ')              
    .replace(/!\[.*?\]\(.*?\)/g, ' ')      
    .replace(/\[([^\]]*)\]\(.*?\)/g, '$1')
    .replace(/[#*_`>~-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const index = fs
  .readdirSync(dir)
  .filter((f) => f.endsWith('.md'))
  .map((f) => {
    try {
      const { attributes, body } = fm(fs.readFileSync(path.join(dir, f), 'utf8'));
      return {
        id: attributes.slug || f.replace(/\.md$/, ''),
        title: attributes.title || '',
        date: attributes.date || '',
        tags: attributes.tags || '',
        body: clean(body),
      };
    } catch {
      return null;
    }
  })
  .filter(Boolean);

fs.writeFileSync(
  path.join(process.cwd(), 'public/search-index.json'),
  JSON.stringify(index)
);
console.log(`search index: ${index.length} posts`);