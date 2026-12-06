use std::io::{self, Read, Write};

pub const MAX_PAYLOAD: usize = 1_024;

pub fn write_frame(out: &mut impl Write, payload: &[u8]) -> io::Result<()> {
    let size = payload.len();
    if size > MAX_PAYLOAD {
        return Err(io::Error::new(
            io::ErrorKind::InvalidInput,
            "payload terlalu panjang",
        ));
    }
    let header = (size as u16).to_be_bytes();
    out.write_all(&header)?;
    out.write_all(payload)
}

pub fn read_frame(input: &mut impl Read) -> io::Result<Vec<u8>> {
    let mut header = [0; 2];
    input.read_exact(&mut header)?;
    let length = usize::from(u16::from_be_bytes(header));
    if length > MAX_PAYLOAD {
        return Err(io::Error::new(
            io::ErrorKind::InvalidData,
            "panjang frame melewati batas",
        ));
    }
    let mut payload = vec![0; length];
    input.read_exact(&mut payload)?;
    Ok(payload)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn accepts_multiple_frames_in_sequence() {
        let mut buffer = Vec::new();
        write_frame(&mut buffer, b"").unwrap();
        write_frame(&mut buffer, b"halo").unwrap();
        let mut stream = &buffer[..];
        assert_eq!(read_frame(&mut stream).unwrap(), b"");
        assert_eq!(read_frame(&mut stream).unwrap(), b"halo");
    }

    #[test]
    fn handles_bad_lengths_and_partial_payload() {
        let too_long = ((MAX_PAYLOAD + 1) as u16).to_be_bytes();
        assert_eq!(
            read_frame(&mut &too_long[..]).unwrap_err().kind(),
            io::ErrorKind::InvalidData
        );
        assert_eq!(
            read_frame(&mut &[0, 2, b'X'][..]).unwrap_err().kind(),
            io::ErrorKind::UnexpectedEof
        );
        let mut out = Vec::new();
        assert_eq!(
            write_frame(&mut out, &[0; MAX_PAYLOAD + 1])
                .unwrap_err()
                .kind(),
            io::ErrorKind::InvalidInput
        );
        assert!(out.is_empty());
    }
}
