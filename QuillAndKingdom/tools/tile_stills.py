import sys,glob
from PIL import Image
d,o,c=sys.argv[1],sys.argv[2],int(sys.argv[3]) if len(sys.argv)>3 else 3
F=sorted(glob.glob(d+'/f/*')); w=1920//c; h=w*9//16; W=Image.new('RGB',(c*w,-(-len(F)//c)*h))
for i,f in enumerate(F): W.paste(Image.open(f).convert('RGB').resize((w-4,h-4)),((i%c)*w,(i//c)*h))
W.save(o,quality=88); print(len(F),W.size)
