import csv
import io


def ringkas(data: str) -> dict[str, int]:
    hasil: dict[str, int] = {}
    reader = csv.reader(io.StringIO(data), strict=True)
    for row in reader:
        if not row:
            continue
        if len(row) != 2:
            raise ValueError(f"baris {reader.line_num}: kolom tidak sesuai")
        sku, units = (field.strip() for field in row)
        if not sku or not units.isascii() or not units.isdecimal():
            raise ValueError(f"baris {reader.line_num}: nilai tidak sesuai")
        hasil[sku] = hasil.get(sku, 0) + int(units)
    return dict(sorted(hasil.items()))
