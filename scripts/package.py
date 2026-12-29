"""Build a deterministic, single-file Hermes Desktop plugin ZIP."""
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

root = Path(__file__).resolve().parents[1]
source = (root / "desktop" / "plugin.js").read_bytes()
name = "hermes-argent"
assert f"const id = '{name}'".encode() in source
archive = root / (name + ".zip")
info = ZipInfo(name + "/plugin.js", (2026, 1, 1, 0, 0, 0))
info.create_system = 3
info.external_attr = 0o100644 << 16
with ZipFile(archive, "w") as package:
    package.writestr(info, source, compress_type=ZIP_DEFLATED, compresslevel=9)
with ZipFile(archive) as package:
    assert package.namelist() == [info.filename]
    assert package.read(info.filename) == source
print(archive.name, archive.stat().st_size, "bytes")
