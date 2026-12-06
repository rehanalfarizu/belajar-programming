use std::{path::Path, process::Command};

#[test]
fn prints_sorted_output_and_rejects_missing_input() {
    let executable = env!("CARGO_BIN_EXE_akademi-stok");
    let fixture = Path::new(env!("CARGO_MANIFEST_DIR")).join("contoh.csv");
    let result = Command::new(executable).arg(fixture).output().unwrap();
    assert!(result.status.success());
    assert_eq!(result.stdout, b"A: 7\nZ: 1\n");
    assert!(result.stderr.is_empty());

    let result = Command::new(executable).output().unwrap();
    assert!(!result.status.success());
    assert!(result.stdout.is_empty());
    assert!(String::from_utf8(result.stderr).unwrap().contains("pakai:"));
}
