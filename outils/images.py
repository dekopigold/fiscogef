# Fabrique logo, favicon et aperçu à partir de l'affiche reçue (img/affiche-source.webp)
from PIL import Image, ImageDraw, ImageFont
import os
os.chdir(os.path.join(os.path.dirname(__file__), '..'))
src = Image.open('img/affiche-source.webp').convert('RGB')
print('bleu', src.getpixel((200,175)), 'rouge', src.getpixel((140,255)), 'bleu fond', src.getpixel((200,430)))
logo = src.crop((84, 22, 141, 90))
logo_hd = logo.resize((logo.width*6, logo.height*6), Image.LANCZOS)  # pour l aperçu
logo = logo_hd.resize((round(logo_hd.width*132/logo_hd.height), 132), Image.LANCZOS).quantize(colors=128)  # 2x la taille affichée (58-66 px)
logo.save('img/logo.png', optimize=True)
sym = src.crop((86, 22, 140, 74)); side = 54
sym = sym.resize((256, 256), Image.LANCZOS)
sym.resize((96, 96), Image.LANCZOS).quantize(colors=128).save('img/favicon.png', optimize=True)
sym.resize((180, 180), Image.LANCZOS).quantize(colors=160).save('img/apple-touch-icon.png', optimize=True)
# aperçu 1200x630
F = 'D:/CLAUDE BUREAU/Branding-Pierre/outils/polices/Poppins-%s.ttf'
BLEU=(10,90,156); ROUGE=(227,7,34); NAVY=(11,42,74)
im = Image.new('RGB', (1200,630), (255,255,255)); d = ImageDraw.Draw(im)
d.rectangle((0,0,1200,14), fill=ROUGE); d.rectangle((0,616,1200,630), fill=BLEU)
l = logo_hd.resize((int(logo.width*330/logo.height), 330), Image.LANCZOS); im.paste(l, (70, 150))
d.text((420,120), 'Confiez-nous vos', font=ImageFont.truetype(F%'SemiBold',44), fill=NAVY)
d.text((420,175), 'ÉTATS FINANCIERS', font=ImageFont.truetype(F%'Bold',66), fill=BLEU)
d.text((420,255), '& évitez les', font=ImageFont.truetype(F%'SemiBold',44), fill=NAVY)
d.text((420,305), 'PÉNALITÉS', font=ImageFont.truetype(F%'Bold',92), fill=ROUGE)
d.text((420,450), 'FISCOGEF Expertise · Adidogomé, Lomé', font=ImageFont.truetype(F%'Medium',32), fill=NAVY)
d.text((420,500), '+228 93 35 40 03 · 93 76 88 39', font=ImageFont.truetype(F%'Medium',30), fill=(90,100,120))
im.save('img/apercu.jpg', quality=88)
