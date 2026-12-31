import { PAGES } from '../../lib/pages';
import { renderCard } from '../../lib/og';

export const getStaticPaths = () => PAGES.map((page) => ({ params: { page: page.path === '/' ? 'home' : page.path.slice(1) }, props: { page } }));

export const GET = async ({ props }) => new Response(await renderCard(props.page), { headers: { 'Content-Type': 'image/png' } });
