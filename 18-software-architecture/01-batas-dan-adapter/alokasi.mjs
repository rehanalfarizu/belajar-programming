export function buildAllocation({ repository, now }) {
  return async function allocate({ requestId, seats }) {
    if (typeof requestId !== 'string' || requestId.length === 0 || !Number.isSafeInteger(seats) || seats < 1) {
      return { outcome: 'invalid' };
    }
    return repository.tryReserve({ requestId, seats, at: now() });
  };
}

export function inMemoryAllocation(capacity) {
  const requests = new Map();
  let free = capacity;
  return {
    tryReserve(record) {
      if (requests.has(record.requestId)) {
        const previous = requests.get(record.requestId);
        return previous.seats === record.seats ? previous.result : { outcome: 'conflict' };
      }
      if (record.seats > free) return { outcome: 'full' };
      free -= record.seats;
      const result = { outcome: 'accepted', free, at: record.at };
      requests.set(record.requestId, { seats: record.seats, result });
      return result;
    },
  };
}

if (import.meta.main) {
  const allocate = buildAllocation({ repository: inMemoryAllocation(2), now: () => 25 });
  console.log(JSON.stringify(await allocate({ requestId: 'A', seats: 1 })));
  console.log(JSON.stringify(await allocate({ requestId: 'B', seats: 2 })));
}
