import sitemap from '@/app/sitemap';
import { blogPosts } from '@/lib/blogData';

describe('sitemap lastModified', () => {
  const entries = sitemap();

  it('is only set on blog posts, where it is the real revision date', () => {
    const expected = new Map(
      blogPosts.map((post) => [`https://cv-prime.in/blog/${post.slug}`, post.lastUpdated]),
    );
    const dated = entries.filter((entry) => entry.lastModified !== undefined);

    expect(dated).toHaveLength(blogPosts.length);
    for (const entry of dated) {
      expect(entry.lastModified).toBe(expected.get(entry.url));
    }
  });

  it('lists each URL once', () => {
    const urls = entries.map((entry) => entry.url);
    expect(new Set(urls).size).toBe(urls.length);
  });
});
