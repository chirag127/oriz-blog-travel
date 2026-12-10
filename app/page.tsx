import { ListingView } from '@/components/views/ListingView';
import { siteData } from '@/lib/data';
import { pageCount } from '@/lib/listing';

export default function HomePage() {
  const { posts } = siteData();
  return <ListingView route={{ kind: 'home', page: 1, pages: pageCount(posts.length) }} posts={posts} />;
}
