import { notFound } from 'next/navigation';
import { activities } from '../../data.mjs';
import MarkButton from './mark-button';

export function generateStaticParams() {
  return activities.map(({ id }) => ({ id }));
}

export default async function Page({ params }) {
  const { id } = await params;
  const activity = activities.find((item) => item.id === id);
  if (!activity) notFound();

  return (
    <>
      <h1>{activity.name}</h1>
      <MarkButton />
    </>
  );
}
