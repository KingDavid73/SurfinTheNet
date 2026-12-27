"""Draw the Bellwater button exchange. Run with Python + Pillow; no source images."""
from pathlib import Path
from math import cos, sin, pi
from PIL import Image, ImageDraw

out = Path(__file__).resolve().parents[1] / 'assets/images/critters'
out.mkdir(parents=True, exist_ok=True)
# A deliberately small shared palette, index zero is the transparent matte.
colors = ('000000 190e2d fff9db ffe352 ffa32f ad442a ef3348 ff94bd '
          '5b224f a340a7 6744c3 341e78 ae97ff 41dbeb 2073ac aefff2 '
          '134639 428644 8dd943 ddfa77 83502a ce8856 996e99 ffffff').split()
palette = bytes.fromhex(''.join(colors)).ljust(768, b'\0')


def disc(x,y,r,c,edge=1,w=2,ry=None):
    h = r if ry is None else ry
    d.ellipse((x-r,y-h,x+r,y+h),c,edge,w)


def path(pts,c,w=2):
    d.line(pts,c,w,joint="curve")


def shape(pts,fill,edge=1,w=2):
    d.polygon(pts,fill)
    path(pts+[pts[0]],edge,w)


def eye(x,y,r,dx=0,dy=0,shut=False):
    if shut:
        path([(x-r,y-1),(x,y+2),(x+r,y-1)],1,3)
        return
    disc(x,y,r,23,ry=r+1)
    disc(x+dx,y+dy,r-3,13,1,1)
    disc(x+dx,y+dy,r-5,1,1,1)
    disc(x+dx-1,y+dy-2,1,23,23)


def twinkle(x,y,r):
    path([(x-r,y),(x+r,y)],3,1)
    path([(x,y-r),(x,y+r)],2,1)
    d.point((x,y),23)


def bog(i,a):
    # A slug at the end of a very long night. The fly escapes.
    up=round(2*sin(a))
    disc(46,69,37,16,ry=5)
    for x in range(17,71,9):
        disc(x,64+round(2*sin(x+a)),7,18,16,1,5)
    disc(38,52,23,17,1,2,15)
    disc(57,50+up,16,18,1,2,18)
    disc(52,47+up,13,18,18)
    for x in (28,39,49):
        disc(x,56+int(sin(x)*4),3,19,17,1)
    # Fly agaric cap and gills
    shape([(12,46+up),(19,26+up),(28,18+up),(43,16+up),(53,21+up),(64,38+up),(48,45+up),(22,48+up)],6)
    disc(37,43+up,26,21,1,2,5)
    for x in range(17,60,6):
        path([(x,42+up),(x+2,45+up)],20,1)
    for x,y,r in [(24,30,4),(38,23,4),(48,32,5),(16,38,2),(32,35,2)]:
        disc(x,y+up,r,2,2,1)
    for x,y,r in [(53,26,8),(67,30,9)]:
        path([(x-3,49+up),(x,y+up)],1,6)
        path([(x-3,49+up),(x,y+up)],19,3)
        eye(x,y+up,r,3,-1,i==13)
    disc(66,51+up,6,8,ry=4)
    if 7<=i<=10:
        path([(67,51+up),(81,50),(86,[40,23,24,42][i-7])],1,6)
        path([(67,51+up),(81,50),(86,[40,23,24,42][i-7])],7,3)
    fx=81+round(6*sin(a))
    fy=15+round(7*cos(a*2))
    for sign in (-1,1):
        disc(fx+sign*4,fy-3-(i%2)*3,3,15,14,1,2)
    disc(fx,fy,4,3,20,1)
    twinkle(fx,fy,2+i%3)


def pad(i,a):
    y=round(4*sin(a))
    # Cable curls into a waving plug.
    cable=[(41,35+y),(27,13),(16,11),(7,18),(6,32),(15,40),(24,30),(19,23)]
    path(cable,1,7);path(cable,12,3)
    d.rectangle((15,16,23,26),11,1,2)
    path([(17,16),(17,12)],2);path([(21,16),(21,12)],2)
    for sign in (-1,1):
        x=49+sign*14
        k=round(sign*6*cos(a))
        path([(x,48+y),(x+k,62),(x+sign*5,67+k)],1,6)
        disc(x+sign*7,68+k,10,4,1,2,5)
    shape([(20,52+y),(23,32+y),(31,25+y),(67,25+y),(75,31+y),(84,50+y),(81,58+y),(74,59+y),(62,50+y),(39,50+y),(29,61+y),(22,60+y)],10)
    path([(25,43+y),(28,33+y),(34,29+y),(68,29+y)],12,3)
    path([(33,36+y),(33,49+y)],1,5)
    path([(26,42+y),(40,42+y)],1,5)
    for x,h in [(66,44),(74,38)]:
        disc(x,h+y,4,6 if i%4 else 3,1,1)
    eye(52,25+y,13,round(4*sin(a)),0,i in (8,9))
    disc(52,45+y,9,1,ry=5)
    d.rectangle((48,41+y,51,45+y),2)
    d.rectangle((53,41+y,56,45+y),2)
    disc(54,49+y,4,7,1,1,2+i%4)
    twinkle(81,16,2+i%4)


def shoe(i,a):
    y=-round(10*max(0,sin(a)))
    for k in range(3):
        x=3+(i*4+k*6)%9
        path([(x,33+k*9+y),(x+12,33+k*9+y)],3)
    for x in (34,68):
        disc(x,63+y,10,1)
        disc(x,63+y,7,13,11)
        path([(x-round(6*cos(a*3)),63+y-round(6*sin(a*3))),(x+round(6*cos(a*3)),63+y+round(6*sin(a*3)))],2,2)
    shape([(18,54+y),(22,19+y),(41,15+y),(53,34+y),(78,38+y),(86,50+y),(80,58+y),(23,58+y)],6)
    path([(25,26+y),(28,47+y),(42,37+y),(32,38+y),(40,28+y)],3,4)
    for n in range(3):
        path([(35+n*4,20+n*5+y),(48+n*4,17+n*5+y)],23)
    d.rounded_rectangle((18,49+y,85,58+y),4,2,1,2)
    h=round(4+4*sin(2*a))
    shape([(48,43+y),(82,42+y),(78,49+y+h),(57,52+y+h)],1)
    for x in range(53,81,7):
        d.polygon([(x,44+y),(x+5,44+y),(x+3,48+y)],23)
    path([(63,49+y+h),(74,48+y+h)],7,3)
    eye(57,29+y,10,3,1,i==12)
    eye(73,30+y,9,3,1,i==12)
    path([(47,17+y),(59,22+y)],1,4)
    path([(71,23+y),(83,19+y)],1,4)


def slice_guy(i,a):
    y=round(3*sin(a))
    for j in range(5):
        x=32+j*8
        tail=[(x+round((k/16)*8*sin(a+j+k/4)),47+y+k) for k in range(0,24,2)]
        path(tail,1,8);path(tail,4,4)
        disc(*tail[-1],3,3,1,1)
    shape([(14,20+y),(80,20+y),(48,65+y)],3)
    for x,h in [(32,29),(59,48),(64,28),(44,47),(47,24)]:
        disc(x,h+y,6,6,5,1)
    d.rounded_rectangle((9,9+y,86,24+y),7,21,1,2)
    path([(14,16+y),(18,12+y),(75,12+y)],4,3)
    for x in (26,48,69):
        disc(x,17+y,2,5,5)
    for x in (36,57):
        eye(x,34+y,11,round(3*cos(a)),1,i==13)
    disc(47,48+y,6,1,ry=round(4+2*sin(2*a)))
    d.rectangle((45,44+y,48,47+y),2)
    twinkle(12,42,2+i%4)
    twinkle(80,51,4-i%3)


def letter(i,a):
    # Zack saved the stray cursor, too.
    w=[36,36,36,36,36,36,36,36,36,36,30,18,4,16,28,36][i]
    flap=[0,12,24,32,36,36,36,35,24,6,0,0,0,0,0,0][i]
    l,r=48-w,48+w
    d.rectangle((l,29,r,72),14,1,2)
    if flap:
        shape([(l,30),(48,42-flap),(r,30)],12)
        h=39-min(27,flap)
        shape([(48,h+18),(32,h+4),(33,h-3),(40,h-7),(48,h-1),(55,h-7),(63,h-3),(64,h+4)],6)
        path([(36,h),(40,h-3),(43,h-2)],7,2)
    shape([(l,30),(48,50),(r,30),(r,71),(l,71)],15)
    if w>10:
        path([(l+2,68),(48,46),(r-2,68)],14,2)
        for x in (48-w//2,48+w//2):
            eye(x,53,7,0,-2,i==8)
        path([(43,62),(48,66),(53,62)],1)
    if not flap:
        shape([(l,29),(r,29),(48,48)],12)
    twinkle(15,13,2+i%4)
    if i==6:
        shape([(57,19),(58,40),(63,35),(68,44),(72,41),(66,32),(75,32)],23,1,1)


def lid(i,a):
    y=round(3*cos(2*a))
    disc(48,72,31,16,1,1,4)
    for side in (-1,1):
        x=48+side*round(20*sin(a))
        h=65-round(9*max(0,side*cos(a)))
        path([(48+side*8,44+y),(x-5,54),(x,h)],1,5)
        disc(x+4,h,10,4,ry=6)
        path([(x-4,h+2),(x+12,h+2)],2)
    disc(43,32+y,25,11)
    for k in range(-16,22,6):
        path([(17,32+y+k),(32,32+y+k-2)],1,1) if abs(k)<14 else None
    disc(49,32+y,25,14)
    disc(49,32+y,21,13,15)
    disc(49,32+y,18,14,11,1)
    for x in [43,59]:
        eye(x,29+y,9,2,-1,i==11)
    path([(47,43+y),(54,40+y),(59,42+y)],1)
    for n in range(3):
        twinkle(10+n*9,58+round(4*sin(a+n)),1+(i+n)%3)

def bass(i,a):
    y=round(5*sin(2*a))
    disc(48,36+y,35,10)
    disc(48,36+y,30,1)
    for side in (-1,1):
        x=48+side*33
        disc(x,41+y,10,13,ry=16)
        disc(x,41+y,6,11,ry=12)
        disc(x,41+y,3,7,ry=5+i%4)
    disc(48,43+y,28,18,ry=21)
    for x in (33,63):
        disc(x,27+y,14,18)
        eye(x,27+y,10,round(3*sin(a)),0,i in (6,7))
    disc(48,47+y,19,1,ry=4+round(3*cos(2*a)))
    disc(48,57+y,12,19,16,1,4)
    for n in range(7):
        h=round(5+4*sin(n*2+a*4))
        d.rectangle((20+n*8,75-h,25+n*8,75),[13,7,19][n%3],1)
    twinkle(9,14,2+i%4)

def cactus(i,a):
    y=round(3*sin(a))
    for side in (-1,1):
        x=48+side*30
        pts=[(46,52),(x,49),(x,34+round(6*side*cos(a)))]
        path(pts,1,14)
        path(pts,18,9)
    disc(48,44+y,18,17,ry=27)
    for x in (37,46,56):
        path([(x,28+y),(x,65)],18,3)
    for x in (40,55):
        eye(x,35+y,7,1,0,i in (4,5,6))
    disc(47,48+y,5,1,ry=round(4+2*cos(2*a)))
    shape([(28,57),(68,57),(62,75),(33,75)],5)
    d.rectangle((25,55,70,62),4,1,2)
    shape([(15,13+y),(32,18+y),(35,4+y),(46,8+y),(60,4+y),(65,18+y),(82,11+y),(72,24+y),(25,26+y)],4)
    path([(33,17+y),(62,16+y)],6,4)
    twinkle(46,17+y,4)
    for x in (6,83):
        h=round(28-(i*2+x)%22)
        disc(x,h,4,3,1,1,3)
        path([(x+3,h),(x+3,h-8),(x+8,h-6)],1)

def moth(i,a):
    y=round(4*sin(a))
    for s in (-1,1):
        def wing(x,h):
            return (48+s*round(x*(.74+.25*cos(2*a))),h+y)
        shape([wing(2,43),wing(34,35),wing(31,68),wing(14,64)],10,15)
        shape([wing(0,48),wing(17,18),wing(45,9),wing(40,39),wing(25,52)],14,15)
        shape([wing(10,43),wing(39,16),wing(31,36)],7,2,1)
        path([(48,36+y),(48+s*9,11+y)],2)
        twinkle(48+s*9,11+y,3)
        twinkle(48+s*34,59-y,2+i%5)
    shape([(39,43+y),(48,68+y),(57,43+y)],13,2)
    disc(48,34+y,14,11,2)
    for x in (42,54):
        eye(x,35+y,6,0,-1,i==10)
    twinkle(48,53+y,4)

for name, draw in [('lid',lid),('bass',bass),('cactus',cactus),('moth',moth),('bog',bog),('pad',pad),('shoe',shoe),('slice',slice_guy),('letter',letter)]:
    frames=[]
    for n in range(16):
        frame=Image.new("P",(96,80))
        frame.putpalette(palette)
        d=ImageDraw.Draw(frame)
        draw(n,pi*n/8)
        frames.append(frame)
    still = 5 if name=='letter' else 0
    frames[still].save(out/(name+'.png'),transparency=0)
    if name=='letter':
        for n,frame in enumerate(frames):
            frame.save(out/f'school-{n}.png',transparency=0)
    frames[0].save(out/(name+'.gif'),save_all=True,append_images=frames[1:],
                   duration=[410]+[105]*14+[200],loop=0,disposal=2,transparency=0,optimize=False)

