pub mod frame;
pub mod work;

#[repr(C)]
pub struct Reading {
    pub sample_id: u32,
    pub value: u16,
}

/// Melihat representasi native-endian milik slice hingga borrow selesai.
pub fn native_bytes(values: &[u16]) -> &[u8] {
    let count = std::mem::size_of_val(values);
    // Slice asal berisi u16 yang sudah diinisialisasi. u8 dapat melihat
    // representasi byte dengan alignment 1, dalam alokasi dan lifetime yang sama.
    unsafe { std::slice::from_raw_parts(values.as_ptr().cast::<u8>(), count) }
}

// SAFETY: symbol ini unik dalam library latihan. Input dan output berupa u32.
#[unsafe(no_mangle)]
pub extern "C" fn akademi_scale_v1(value: u32, factor: u32) -> u32 {
    value.saturating_mul(factor)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn byte_view_respects_native_order() {
        assert_eq!(native_bytes(&[0x0102_u16]), 0x0102_u16.to_ne_bytes());
        assert!(native_bytes(&[]).is_empty());
        assert_eq!(std::mem::offset_of!(Reading, sample_id), 0);
        assert_eq!(std::mem::offset_of!(Reading, value), 4);
    }

    #[test]
    fn abi_explicitly_saturates_overflow() {
        assert_eq!(akademi_scale_v1(3, 4), 12);
        assert_eq!(akademi_scale_v1(u32::MAX, 2), u32::MAX);
    }
}
