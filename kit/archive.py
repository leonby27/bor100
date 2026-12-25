"""Bundle the technical files for both GitHub Pages and the standalone viewer."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

root = Path(__file__).resolve().parents[1]
folder = root.parent / 'Bor-100-E1'
files = ['Readme.txt', 'B100-E1.pdf', 'B100-E1.glb', 'B100-E1.dxf',
         'Kit.csv', 'Panels.csv', 'Points.csv', 'Screws.csv', 'B100-E1.json']
with ZipFile(root / 'dist' / 'B100-E1.zip', 'w', compression=ZIP_DEFLATED) as archive:
    for name in files:
        archive.write(folder / name, 'Bor-100-E1/' + name)
