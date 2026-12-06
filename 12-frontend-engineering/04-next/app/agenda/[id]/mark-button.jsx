'use client';

import { useState } from 'react';

export default function MarkButton() {
  const [marked, setMarked] = useState(false);
  return (
    <button aria-pressed={marked} onClick={() => setMarked(!marked)}>
      {marked ? 'Sudah ditandai' : 'Tandai kegiatan'}
    </button>
  );
}
