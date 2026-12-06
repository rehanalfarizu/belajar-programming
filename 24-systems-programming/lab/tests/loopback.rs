use akademi_sistem::frame::{read_frame, write_frame};
use std::{
    net::{TcpListener, TcpStream},
    thread,
    time::Duration,
};

#[test]
fn preserves_framing_over_tcp() {
    let server = TcpListener::bind("127.0.0.1:0").unwrap();
    let addr = server.local_addr().unwrap();
    let timeout = Duration::from_secs(2);
    let mut client = TcpStream::connect_timeout(&addr, timeout).unwrap();
    client.set_read_timeout(Some(timeout)).unwrap();
    client.set_write_timeout(Some(timeout)).unwrap();

    let peer = thread::spawn(move || {
        let (mut server_side, _) = server.accept().unwrap();
        server_side.set_read_timeout(Some(timeout)).unwrap();
        server_side.set_write_timeout(Some(timeout)).unwrap();
        let payload = read_frame(&mut server_side).unwrap();
        write_frame(&mut server_side, &payload).unwrap();
    });
    write_frame(&mut client, b"persediaan").unwrap();
    assert_eq!(read_frame(&mut client).unwrap(), b"persediaan");
    peer.join().unwrap();
}
