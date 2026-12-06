import Link from 'next/link';
import { activities } from './data.mjs';

export default function Page() {
  return (
    <>
      <h1>Jadwal komunitas</h1>
      <ul>
        {activities.map((item) => <li key={item.id}><Link href={`/agenda/${item.id}`}>{item.name}</Link></li>)}
      </ul>
    </>
  );
}
