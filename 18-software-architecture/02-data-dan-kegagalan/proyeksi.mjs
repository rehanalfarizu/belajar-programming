export function createProjection() {
  const latest = new Map();

  return {
    consume(event) {
      const previous = latest.get(event.room);
      if (previous && previous.version >= event.version) return false;
      latest.set(event.room, { version: event.version, reserved: event.reserved });
      return true;
    },

    read(room) {
      return latest.get(room)?.reserved ?? null;
    },
  };
}

if (import.meta.main) {
  const projection = createProjection();
  console.log(projection.consume({ room: 'A', version: 2, reserved: 1 }));
  console.log(projection.consume({ room: 'A', version: 1, reserved: 0 }));
  console.log(projection.read('A'));
}
