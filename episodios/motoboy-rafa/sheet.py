import sys,glob
from PIL import Image, ImageDraw
d,out=sys.argv[1],sys.argv[2]; cols=int(sys.argv[3]) if len(sys.argv)>3 else 7
fs=sorted(glob.glob(d+'/f*.png')); w,h=270,480
rows=(len(fs)+cols-1)//cols; S=Image.new('RGB',(cols*w,rows*(h+24)),'white'); D=ImageDraw.Draw(S)
for i,f in enumerate(fs):
  im=Image.open(f).convert('RGB').resize((w,h)); x,y=(i%cols)*w,(i//cols)*(h+24); S.paste(im,(x,y+24))
  fr=int(f.split('/f')[-1][:4]); D.text((x+6,y+5),f"{fr/30:.1f}s",fill='black')
S.save(out,quality=88)
