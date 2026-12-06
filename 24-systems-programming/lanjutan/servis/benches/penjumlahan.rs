use akademi_sistem::work::sum_parallel;
use criterion::{Criterion, criterion_group, criterion_main};
use std::{hint::black_box, time::Duration};

fn benchmark(c: &mut Criterion) {
    let values: Vec<u16> = (0..20_000).map(|i| (i % 512) as u16).collect();
    let serial = |slice: &[u16]| slice.iter().map(|&value| u64::from(value)).sum::<u64>();
    assert_eq!(sum_parallel(&values, 4), Ok(serial(&values)));
    let mut group = c.benchmark_group("stok-20000");
    group.sample_size(10);
    group.warm_up_time(Duration::from_millis(500));
    group.measurement_time(Duration::from_secs(1));
    group.bench_function("serial", |b| b.iter(|| serial(black_box(&values))));
    group.bench_function("empat-thread-baru", |b| {
        b.iter(|| sum_parallel(black_box(&values), 4).unwrap())
    });
    group.finish();
}

criterion_group!(benches, benchmark);
criterion_main!(benches);
