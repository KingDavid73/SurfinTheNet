"""Draw the residents' tiny transparent looping GIFs and stills. Requires Pillow."""
from pathlib import Path
from math import sin, cos, pi
from PIL import Image, ImageDraw

out = Path(__file__).resolve().parents[1] / "assets/images/homebrew"
out.mkdir(exist_ok=True, parents=True)
colors = "000000 16102b fffbe0 ffc32e e57318 b53352 f783bd 3e2690 66e4ff 25799f 7dee64 255341 bccbe6 605587".split()
palette = list(bytes.fromhex("".join(colors))) + [0] * (768 - 3*len(colors))


def frames(name, painter, n=16, speed=110):
    pictures = []
    for i in range(n):
        image = Image.new("P", (48, 32), 0)
        image.putpalette(palette)
        painter(ImageDraw.Draw(image), i, i*2*pi/n)
        pictures.append(image)
    pictures[0].save(out/(name+".png"), transparency=0)
    pictures[0].save(out/(name+".gif"), save_all=True, append_images=pictures[1:],
                     duration=speed, loop=0, disposal=2, transparency=0, optimize=False)


def star(d, x, y, r):
    d.line((x-r,y,x+r,y), 2)
    d.line((x,y-r,x,y+r), 2)
    d.point((x,y), 3)


def coin(d, i, a):
    w = round(2+10*abs(cos(a)))
    d.ellipse((24-w,3,26+w,28),4,1)
    d.ellipse((22-w,3,22+w,28),3,1)
    d.ellipse((24-w,5,20+w,26),outline=4)
    if w>7:
        d.polygon([(17,12),(21,14),(22,9),(24,14),(28,12),(26,19),(18,19)],5)
        d.line((18,21,26,21),5)
    if i<6: star(d,31,6,5-i)


def bobber(d,i,a):
    y=round(3*sin(a))+[0,0,0,0,0,0,3,7,8,6,0,-2,0,0,0,0][i]
    d.line((2,0,22,8+y),1)
    d.ellipse((15,7+y,29,21+y),2,1)
    d.pieslice((15,7+y,29,21+y),180,360,5,1)
    d.rectangle((21,4+y,23,7+y),5,1)
    for k in (0,7):
        w=6+(i+k)%10
        d.arc((22-w,18+k//2,22+w,23+k//2),0,180,8,2)
    if 8<=i<=11:
        for x in (9,34): d.ellipse((x,15-i//2,x+2,17-i//2),8)


def floppy(d,i,a):
    d.rectangle((10,2,37,29),7,1)
    d.rectangle((14,2,31,12),12,1)
    d.rectangle((24,4,28,11),1)
    d.rectangle((14,17,33,28),2,1)
    for y in (21,24): d.line((17,y,29,y),9)
    d.rectangle((32,4,35,6),10 if i in (3,4,7,10) else 11)
    if 2<i<11:
        y=6+i%4
        d.polygon([(34,y),(40,y),(40,y-4),(47,y+2),(40,y+8),(40,y+4),(34,y+4)],10,1)


def tape(d,i,a):
    d.rounded_rectangle((1,2,46,29),3,13,1,2)
    d.rectangle((4,5,43,21),6,1)
    d.rectangle((4,7,43,10),5)
    d.rounded_rectangle((8,9,39,19),5,1)
    for x in (14,33):
        d.ellipse((x-4,10,x+4,18),12)
        for k in range(3):
            angle=a/3+k*2*pi/3
            d.line((x,14,x+round(cos(angle)*4),14+round(sin(angle)*4)),1)
    d.polygon([(8,28),(11,23),(36,23),(39,28)],1)
    for x in (14,32): d.ellipse((x,25,x+2,27),12)


def bird(d,i,a):
    y=round(2*sin(a))
    wing=round(10*cos(a))
    d.polygon([(4,14+y),(17,17+y),(24,14+y),(33,10+y),(43,14+y),(35,15+y),(23,24+y)],8,1)
    d.polygon([(16,17+y),(10,12-wing+y),(31,17+y),(23,22+y)],2,7)
    d.line((23,21+y,10,12-wing+y),9)
    d.point((34,13+y),1)


def heart(d,i,a):
    for x,y in [(14,15),(34,15)]: d.polygon([(x-10,y),(x,y-5),(x+10,y),(x,y+5)],2,5)
    d.polygon([(24,28),(10,15),(10,9),(15,4),(20,4),(24,8),(28,4),(33,4),(38,9),(38,15)],5,1)
    d.line((14,11,17,7,20,7),6,2)
    star(d,16,9,max(0,5-i))
    star(d,34,17,max(0,5-abs(i-9)))


def wheel(d,i,a):
    d.ellipse((10,1,39,30),9,1)
    d.ellipse((12,3,37,28),1,8)
    for j in range(8):
        angle=a/8+j*pi/4
        d.line((24,16,24+round(12*cos(angle)),16+round(12*sin(angle))),13)
    y=round(sin(a)*1.5)
    d.ellipse((15,13+y,31,23+y),4,1)
    d.ellipse((25,11+y,35,21+y),3,1)
    d.ellipse((26,9+y,30,13+y),6,1)
    d.rectangle((31,14+y,32,15+y),1)
    for x in (19,27): d.line((x,21+y,x+round(3*sin(2*a)),25),2,2)


def butterfly(d,i,a):
    x=24+round(6*cos(a))
    y=15+round(4*sin(a))
    for sign in (-1,1):
        w=sign*round(9+5*cos(2*a))
        d.polygon([(x,y),(x+w,y-10),(x+w,y-1),(x+int(w*.65),y+8),(x,y+4)],6,1)
        d.ellipse((x+w//2-2,y-4,x+w//2+1,y),3,5)
        d.line((x,y,x+sign*3,y-6),1)
    d.line((x,y-2,x,y+6),1,2)


def meter(d,i,a):
    for x in range(8):
        h=round(3+2*sin(a+x)+sin(2*a+x*3))
        for k in range(6):
            d.rectangle((5*x+4,25-4*k,5*x+7,27-4*k),[10,10,10,3,4,5][k] if k<h else 13)


def train(d,i,a):
    x=round(1.5*sin(a))
    d.rectangle((4,9,18,26),5,1)
    d.rectangle((2,7,19,10),1)
    d.rectangle((7,12,14,18),8,1)
    d.rectangle((28,8,34,16),1)
    d.rectangle((25,6,37,9),1)
    d.rounded_rectangle((16,14,40,26),4,11,1)
    d.ellipse((37,15,41,19),3,1)
    for c in (12,23,34):
        d.ellipse((c-4,22,c+4,30),1,12)
    d.line((12+x,26+round(2*cos(a)),34+x,26+round(2*cos(a))),4,2)
    for j in (0,4,8):
        p=(i+j)%12
        d.ellipse((29-2*p,4-p//2,33-2*p,6-p//2),12)


for fn in (coin,bobber,floppy,tape,bird,heart,wheel,butterfly,meter,train):
    frames(fn.__name__,fn)

