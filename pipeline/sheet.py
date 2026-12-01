# Hoja de contactos: junta varias capturas en una cuadrícula de 2 columnas.
# Uso: python pipeline/sheet.py salida.jpg captura1.png captura2.png ...
import sys
from PIL import Image
fs=sys.argv[2:]; W,H=960,540
cols=2; rows=(len(fs)+1)//2
im=Image.new('RGB',(W*cols,H*rows),(40,40,40))
for i,f in enumerate(fs):
    im.paste(Image.open(f).convert('RGB').resize((W,H),Image.LANCZOS),((i%cols)*W,(i//cols)*H))
im.save(sys.argv[1],quality=85)
