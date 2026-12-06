interface Meeting {
  readonly title: string;
  room?: string;
}

type Reservation =
  | { status: 'confirmed'; meeting: Meeting }
  | { status: 'waiting'; position: number };

function describe(reservation: Reservation): string {
  if (reservation.status === 'waiting') return `Antrean ${reservation.position}`;
  return `${reservation.meeting.title} · ${reservation.meeting.room ?? 'belum ada ruang'}`;
}

const meeting = { title: 'Diskusi', owner: 'tim' };
console.log(describe({ status: 'confirmed', meeting }));
console.log(describe({ status: 'waiting', position: 2 }));
