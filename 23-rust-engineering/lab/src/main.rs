use akademi_stok::summarize;
use std::{
    env,
    error::Error,
    fs,
    io::{self, ErrorKind},
    process::ExitCode,
};

fn run() -> Result<(), Box<dyn Error>> {
    let mut args = env::args_os().skip(1);
    let path = args
        .next()
        .filter(|_| args.next().is_none())
        .ok_or_else(|| io::Error::new(ErrorKind::InvalidInput, "pakai: akademi-stok BERKAS"))?;
    let text = fs::read_to_string(path)?;
    for (sku, units) in summarize(&text)? {
        println!("{sku}: {units}");
    }
    Ok(())
}

fn main() -> ExitCode {
    if let Err(error) = run() {
        eprintln!("{error}");
        return ExitCode::FAILURE;
    }
    ExitCode::SUCCESS
}
