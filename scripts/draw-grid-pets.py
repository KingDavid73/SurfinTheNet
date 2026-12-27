"""Member-drawn pixel loops for Game Grid & Pet Planet. Run with Python and Pillow."""
from math import sin,cos,pi
from pathlib import Path
from PIL import Image, ImageDraw

OUT = Path(__file__).resolve().parents[1]/"assets/images/grid-pets"
OUT.mkdir(exist_ok=True)
# Outline, paper, amber, violet, aqua, leaf, wood, steel, cream.
PAL = bytes.fromhex("""
000000 170f28 fffbed ffeb45 ff9f25 e83448 ff8cc1 953060
312257 984dea 41c5ff a2ffff 008a80 79f884 c0fe54 8f3821
cd7439 ffd28b 968db7 484260 2854ad 7543a6 e1d4ff 482521
2b3230 f6a24a f9dda6 d1d1c2 787974 46943c 155544 0c141c
""").ljust(768,b"\0")
sway = (0,-1,-2,-3,-2,-1,0,1,2,3,2,1)

def loop(fn):
    global d
    frames=[]
    for t in range(12):
        im=Image.new("P",(104,64))
        im.putpalette(PAL)
        d=ImageDraw.Draw(im)
        fn(t)
        frames.append(im)
    frames[0].save(OUT/(fn.__name__+".png"),transparency=0)
    frames[0].save(OUT/(fn.__name__+".gif"), save_all=True,append_images=frames[1:],
                   duration=[120]*11+[300],loop=0,optimize=False,transparency=0,disposal=2)
    return fn


def ball(x,y,w,h,c,b=1):
    d.ellipse((x-w,y-h,x+w,y+h),c,b)


def line(coords,c=1,w=1):
    d.line(coords,c,w,joint="curve")


def poly(coords,c,b=1):
    d.polygon(coords,c,b)


def box(x,y,w,h,c,b=1):
    d.rectangle((x,y,x+w-1,y+h-1),c,b)


def star(x,y,t):
    r=(1,3,5,3,1,0,0,0,0,0,0,0)[t%12]
    if r:
        line([x-r,y,x+r,y],3)
        line([x,y-r,x,y+r],2)


def eye(x,y,t,r=3):
    if t==10:
        line([x-r,y,x+r,y],1,2)
    else:
        ball(x,y,r,r+1,1)
        d.point((x-1,y-2),2)


@loop
def boots(t):
    # Tries to get both paws on the space bar.
    s=sway[t]
    line([28,40,12,35,6,23,10+s,15,16+s,14],1,8)
    line([28,40,12,35,6,23,10+s,15,16+s,14],4,6)
    for y in [23,28]:
        line([4,y,9,y-2],15,2)
    ball(41,36,26,13,4)
    for x in [24,32,40]:
        line([x,27,x+3,32],15,3)
    y=21+s//2
    poly([41,y,40,y-16,52,y-10,67,y-10,79,y-16,78,y+7,67,y+16,52,y+16,39,y+6],4)
    poly([43,y-12,49,y-8,43,y-4],6,15)
    poly([76,y-12,70,y-8,76,y-4],6,15)
    for x in [55,60,65]:
        line([x,y-9,x,y-4],15,2)
    for x in [50,68]:
        eye(x,y+2,t)
    for x in [55,63]:
        ball(x,y+9,5,4,2,2)
    poly([56,y+6,62,y+6,59,y+9],6)
    for i in [-1,1]:
        line([59+i*12,y+7,59+i*29,y+4],1)
        line([59+i*12,y+9,59+i*27,y+11],1)
    poly([18,43,88,43,97,59,11,59],27)
    for j in range(2):
        for x in range(22-j*3,88,6):
            box(x,45+j*5,5,4,2 if (t+x)%7 else 6,28)
    box(39,55,29,3,2,28)
    for x,k in [(42,1),(71,-1)]:
        ball(x,42+k*s*2,8,5,17)
        line([x,43+k*s*2,x,46+k*s*2],16)


@loop
def comet(t):
    # A dive for the red disc.
    rise=round(sin(pi*t/11)*15)
    x=35+t
    y=37-rise
    ball(46,56,34-rise,3,29,30)
    for k in [-1,1]:
        line([x+11*k,y+2,x+(18+sway[t])*k,y+12,x+25*k,y+14],1,7)
        line([x+11*k,y+2,x+(18+sway[t])*k,y+12,x+25*k,y+14],17,5)
    line([x-15,y,x-26,y-4,x-31,y-11+sway[t]*2],1,7)
    line([x-15,y,x-26,y-4,x-31,y-11+sway[t]*2],4,5)
    ball(x,y,20,10,4)
    box(x+8,y-10,4,16,10)
    ball(x+19,y-7,12,12,17)
    ball(x+25,y-3,10,5,26)
    ball(x+34,y-5,4,3,1)
    ball(x+9,y-11+sway[t],8,6,16)
    eye(x+22,y-11,t)
    dx=max(x+33,95-4*t)
    dy=y if t>=5 else y-5+t
    ball(dx,dy,12,3,5,7)
    line([dx-7,dy-1,dx+6,dy-1],2)
    for k in range(3):
        line([4,33+7*k,7+(4*t+k)%10,33+7*k],11)


@loop
def parsley(t):
    # Two lop rabbits, one diminishing lunch.
    for x,c,e in [(29,17,16),(74,2,27)]:
        ball(x,36,14,17,c)
        y=24+(sway[t] if x==29 else -sway[t])
        ball(x,y,14,12,c)
        for k in [-1,1]:
            ball(x+14*k,y+3,5,12,e)
            eye(x+6*k,y,t,2)
            ball(x+k*7,49,6,4,c)
        ball(x,y+4,2,1,6,7)
    ball(52,56,32,5,11,20)
    for i in range(8-t//2):
        x=34+(i*17)%36
        line([50,55,x,41],12,2)
        for k in [-3,3]:
            ball(x+k,43,4,4,13,30)
    if t>5:
        line([74,28-sway[t],67,34-sway[t]],29,2)
    star(52,11,t)


@loop
def widget(t):
    for r,c in [(29,12),(25,1)]:
        ball(51,31,r,r,c,11)
    for i in range(8):
        a=pi*(i/4+t/12)
        line([51,31,51+round(27*cos(a)),31+round(27*sin(a))],12,2)
    box(28,60,48,3,13)
    y=33+sway[2*t%12]
    for k in [-1,1]:
        ball(48+k*8+sway[t]*k,51,5,2,6)
        ball(50+k*10,y-11,6,6,17)
        ball(50+k*10,y-11,3,3,6,15)
    ball(50,y,17,14,4)
    ball(50,y+6,14,8,26,26)
    for x in [43,57]:
        eye(x,y-3,t,2)
    ball(50,y+2,2,1,1)
    box(48,y+5,5,4,2,16)
    for x in [10,83]:
        for i in range(4):
            box(x,40-i*7,9,5,13 if (i+t)%5 else 3)


@loop
def gomez(t):
    # His eyelid and a vanishing leaf are the only signs of life.
    poly([4,53,85,41,101,32,99,41,83,48,6,60],16,23)
    line([55,39,24,39,10,44,9,51,18,53,25,50],1,8)
    line([55,39,24,39,10,44,9,51,18,53,25,50],29,6)
    for i in range(7):
        x=22+i*6
        poly([x,35,x+3,29-i,x+8,33],14,30)
    ball(43,36,23,9,29)
    poly([54,34,62,24,79,24,86,30,84,36,66,40],14)
    poly([65,39,76,37,67,46],4)
    ball(73,29,4,4,3)
    eye(74,29,t,2)
    line([75,35,84,34])
    for x in [33,58]:
        line([x,36,x-4,43,x+6,47],30,4)
    if t<10:
        poly([82,35,97-t,30+t//2,94-t,40],13,30)
    line([72,0,72,7],23,2)
    poly([68,5,76,5,84,14,60,14],4)
    ball(72,14,10,2,3)
    for x in [60,69,78]:
        line([x,17,x-3,21],3 if t!=6 else 4)


@loop
def pepper(t):
    y=37+sway[t*2%12]
    ball(26,25+sway[t],18,20,1)
    ball(26,21+sway[t],15,15,2)
    ball(32,23+sway[t],12,15,24,24)
    ball(43,y+2,23,11,24)
    line([15,16+sway[t],19,29,26,y-4,55,y-5],2,4)
    for x in [29,52]:
        line([x,y+7,x+sway[t]*2,54],1,6)
    for x in [54,72]:
        ball(x,y-13,5,6,1)
        ball(x,y-13,3,4,6)
    ball(64,y-5,14,13,24)
    poly([60,y-17,68,y-17,64,y+1],2,2)
    for x in [57,71]:
        ball(x,y-6,4,4,2)
        eye(x,y-6,t,2)
    ball(64,y,4,3,6)
    line([49,y+5,90,y+1+sway[t]],23,5)
    line([49,y+5,90,y+1+sway[t]],17,3)
    ball(91,y+1+sway[t],7,5,17,23)
    ball(92,y+sway[t],4,3,16,16)
    star(91,16,t)

@loop
def ping(t):
    # LagMaster's short-lived connection.
    for x in range(6):
        box(6+6*x,37-4*x,5,7+4*x,5 if t>7 else 14 if t>x else 19)
    y=31+sway[t]
    for i in [0,1]:
        poly([42,y-13,55,y-21,83,y-8,88,y+11,64,y+18,43,y+7],1 if i==0 else 8)
    box(44,y-10,39,21,27)
    box(47,y-7,32,13,1)
    for x in [55,70]:
        box(x,y-5,4,9,5 if t>7 else 11,1)
    for x in range(50,77,4):
        box(x,y+7,3,2,5 if (t+x)%3 else 3,1)
    line([47,y-10,39,y-24],2,2)
    ball(39,y-24,3,3,5)
    for i in range(2):
        v=(t*8+24*i)%44
        poly([42-v//2,y-5,30-v//2,y-6,19-v//2,y,37-v//2,y+3],4 if i else 5)
    if t>7:
        line([6,11,38,47],2,3)
        line([38,11,6,47],5,3)


@loop
def rest(t):
    y=26+sway[t]
    ball(52,54,33,6,8,9)
    ball(52,54,26,4,21,22)
    for s in [-1,1]:
        def wing(x,h):
            return (52+s*x,y+h)
        for i,c in enumerate([6,22,2]):
            poly([wing(5,6),wing(47-i*8,-14+i*10+sway[t]*3),
                  wing(38-i*8,-2+i*10+sway[t]*2),wing(10,12)],c,9)
    poly([38,y-4,47,y-17,57,y-17,66,y-4,52,y+21],9)
    poly([38,y-4,51,y-6,52,y+21],6,7)
    poly([52,y-6,57,y-17,66,y-4],11,21)
    poly([47,y-17,51,y-6,38,y-4],2,9)
    star(44,y-11,t)
    for i in range(4):
        star(18+i*23,49-(t*3+7*i)%42,t+i*3)


@loop
def moon(t):
    ball(52,29,22,22,4)
    ball(50,27,20,20,3,3)
    for x,y,r in [(39,16,3),(57,13,2),(66,30,3),(45,43,2)]:
        ball(x,y,r,r,4,4)
    for x in [42,60]:
        eye(x,26,t,4)
        y=31+(t*3+x)%28
        poly([x,y,x-3,y+6,x,y+8,x+3,y+6],10,20)
    line([46,38,48,35,54,35,56,38],1,2)
    for x in [16,85]:
        star(x,19,x+t)
        star(x,42,x+t+5)


@loop
def portal(t):
    for x in [21,83]:
        ball(x,32,12,24,9,1)
        ball(x,32,8,19,1,11)
        ball(x,32,3,13,10,20)
    for i in range(3):
        x=23+(5*t+i*19)%60
        ball(x,47,9,4,19,1)
    x=25+5*t
    y=32-round(sin(t*pi/11)*13)
    box(x-8,y-10,16,18,27)
    box(x-6,y-7,12,6,1)
    for k in [-1,1]:
        box(x+k*3-1,y-6,2,3,13,13)
        line([x+k*3,y+8,x+k*(4+sway[t]),y+13],1,3)
    box(x-3,y+2,6,3,5)
    star(x-13,y,t)


@loop
def taxi(t):
    for i in range(5):
        x=(i*26-t*3)%115
        box(x,7+(i%3)*6,16,30,8)
        for j in range(3):
            box(x+3,23+4*j,4,2,10 if i%2 else 6,20)
    box(1,45,102,13,19)
    for i in range(4):
        line([(i*27-t*9)%108,55,(i*27-t*9)%108+8,55],3,2)
    y=30+sway[t*2%12]//2
    poly([12,y+3,26,y,33,y-13,59,y-13,71,y,88,y+5,88,y+16,12,y+16],3)
    box(37,y-18,17,6,6)
    poly([32,y,37,y-10,45,y-10,45,y],20)
    poly([49,y-10,57,y-10,66,y,49,y],11)
    for i in range(13):
        box(23+i*4,y+4+i%2*3,4,3,1)
    for x in [28,70]:
        ball(x,y+16,8,8,1)
        ball(x,y+16,4,4,18)
        line([x,y+16,x+sway[t],y+13],2)
    box(80,y+7,8,4,2)
    star(89,y+9,t)


@loop
def inspect(t):
    x=44+sway[t]*6
    for i in range(3):
        box(18+3*i,12+4*i,57,32,17)
    for i in range(5):
        line([29,25+i*5,72-(i%2)*13,25+i*5],15)
    line([x+8,31,x+26,53],1,8)
    line([x+8,31,x+26,53],16,4)
    ball(x,25,16,16,28)
    ball(x,25,13,13,11)
    eye(x,25,t,7)
    star(x-10,16,t)
    star(x+12,33,t+5)


@loop
def crown(t):
    y=25+sway[t]
    for k in [-1,1]:
        for z in range(4):
            poly([51,y+13,51+k*(45-z*6),y-16+10*z+sway[t]*3,
                  51+k*(40-z*6),y-6+10*z+sway[t]*3,51+k*8,y+19],26 if z%2 else 4,15)
    ball(52,y,14,13,2)
    poly([40,y-6,34,y-18,46,y-13,52,y-21,57,y-13,69,y-18,63,y-6],3,15)
    ball(52,y-11,3,3,5)
    for x in [45,59]:
        eye(x,y,t,2)
    poly([45,y+6,52,y+2,59,y+6,52,y+17],4,15)
    star(34,y-17,t)
    star(69,y-17,t+6)


@loop
def goblin(t):
    y=28+sway[t]
    poly([34,y-7,10,y-14,20,y+2,39,y+6,73,y+5,81,y-13,64,y-7],13)
    ball(48,y,20,16,29)
    ball(47,y+7,16,9,13,30)
    for x in [39,56]:
        ball(x,y-5,5,6,3)
        eye(x+1,y-5,t,2)
        poly([x-2,y+9,x,y+2,x+3,y+9],2)
    ball(48,y,6,4,29,30)
    for x in [45,51]:
        ball(x,y,1,1,30,30)
    x=78+sway[t]
    box(x-9,35,20,20,5)
    face=t%6+1
    if face%2:
        ball(x,45,2,2,2,2)
    for side in [-5,5]:
        if face>=2:
            ball(x+side,45+side,2,2,2,2)
        if face>=4:
            ball(x+side,45-side,2,2,2,2)
        if face==6:
            ball(x+side,45,2,2,2,2)
    ball(65,54,6,5,13)
    star(91,30,t)


@loop
def boot(t):
    box(22,4,59,43,27)
    box(27,8,49,31,28)
    box(30,11,43,25,31)
    box(64,41,10,3,13)
    for i in range(4):
        if t>=i:
            line([34,14+4*i,39+4*i,14+4*i],13,2)
    if t%4<2:
        box(36,31,5,2,13,13)
    x=61+sway[t]
    for i in range(3):
        box(x-5,16+i*4,11,3,9 if i%2 else 10)
    poly([21,47,81,47,92,59,12,59],27)
    for j in range(2):
        for x in range(24,81,6):
            box(x-2*j,50+4*j,4,3,1)
    star(85,13,t)

