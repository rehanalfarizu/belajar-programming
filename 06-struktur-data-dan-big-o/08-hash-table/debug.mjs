const buckets = [[], [], []];
buckets[1 % 3] = [{ key: 1, value: 'A' }];
buckets[4 % 3] = [{ key: 4, value: 'B' }];
console.log(JSON.stringify(buckets[1]));
