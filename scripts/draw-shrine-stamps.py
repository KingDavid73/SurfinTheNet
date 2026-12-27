"""Original Orbit member animations. Run with Python and Pillow. No input bitmaps."""
from pathlib import Path
from PIL import Image, ImageDraw
from math import cos, sin, pi

dest = Path(__file__).resolve().parents[1] / "assets/images/shrine-stamps"
dest.mkdir(exist_ok=True)
palette = bytes.fromhex("""
000000 180f29 fffff4 ffe653 ff912f e53158 ff86b4 8c2054
31235c 8a55db 32baff a4fbff 008887 70ef8a d2ff72 843422
c0734f fcc687 9f92c5 48406d 1663b4 7939a1 e0d0fc 4e210e
""").ljust(768,b"\0")


def export(draw):
    global d
    frames = []
    for t in range(12):
        im = Image.new("P", (96,64))
        im.putpalette(palette)
        d = ImageDraw.Draw(im)
        draw(t)
        frames.append(im)
    frames[0].save(dest / (draw.__name__ + ".png"), transparency=0)
    frames[0].save(dest / (draw.__name__ + ".gif"), save_all=True,
                   append_images=frames[1:], transparency=0, optimize=False,
                   duration=[140]*11 + [360], disposal=2, loop=0)
    return draw


def box(x,y,w,h,c,b=1):
    d.rectangle((x,y,x+w-1,y+h-1),c,b)


def oval(x,y,w,h,c,b=1):
    d.ellipse((x-w,y-h,x+w,y+h),c,b)


def path(points,c=1,w=1):
    d.line(points,c,w,joint="curve")


def poly(points,c,b=1):
    d.polygon(points,c,b)


def shine(x,y,t):
    r = (1,3,5,3,1,0,0,0,0,0,0,0)[t%12]
    if r:
        path([x-r,y,x+r,y],3)
        path([x,y-r,x,y+r],2)
        d.point((x,y),2)


def eye(x,y,t,r=4):
    if t==9:
        path([x-r,y,x+r,y],1,2)
    else:
        oval(x,y,r,r+1,2)
        oval(x+(1 if t<5 else -1),y+1,2,3,1)
        d.point((x,y),2)


bob = [0,-1,-2,-2,-2,-1,0,1,2,2,2,1]


@export
def kiosk(t):
    # Trent's register grows a new receipt every time it opens.
    h = [0,1,3,6,8,10,10,9,7,4,1,0][t]
    poly([19,44,10,40,9,33,14,32,18,38,22,38],10)
    poly([70,37,82,30,83,22,87,23,90,33,71,45],10)
    box(23,19,49,24,12)
    box(26,22,42,15,11)
    box(38,16,20,4,1)
    box(40,14-h,15,4+h,2)
    for y in range(16-h,18,3):
        path([43,y,52,y],19)
    for i in range(3):
        eye(33+i*14,24-(i%2)*6,t,6)
    poly([23,33,71,33,79,46,16,46],9)
    for i in range(8):
        box(26+i*5,36,4,3,[11,3,6][i%3])
        box(24+i*5,40,4,3,22)
    box(15,45,66,10,8)
    box(19,46,58,6,1)
    for i in range(8):
        box(21+i*7,46,5,3,2)
    box(19,49+h//2,58,6,12)
    box(40,51+h//2,16,2,11,11)
    shine(12,22,t)
    shine(78,11,t+6)


@export
def forecast(t):
    # Tin clockwork rain cloud. The key turns edge-on.
    for x in range(27,73,10):
        y=39+(t*3+x)%21
        path([x,y,x-2,y+3],10,2)
    w=abs(6-t)
    box(45,9,6,14,4)
    for x in [47-w,48+w]:
        oval(x,8,w+1,6,3)
        if w>1:
            oval(x,8,w-2,3,0)
    if t in [4,5,7]:
        poly([49,36,42,49,48,49,42,62,59,44,52,44,58,36],3,15)
    for r,c in [(1,1),(0,18)]:
        for x,y,a,b in [(27,32,12,9),(39,27,13,12),(55,25,14,13),(68,32,12,9)]:
            oval(x,y,a+r,b+r,c,c)
    oval(39,26,11,10,22,22)
    oval(53,23,12,10,22,22)
    oval(61,20,4,3,2,2)
    eye(38,30,t)
    eye(56,30,t)
    path([43,35,47,37,50,35],8)
    shine(81,18,t)


@export
def refraction(t):
    y=29+bob[t]
    for side in [-1,1]:
        def wing(points,c):
            poly([(48+side*x,y+dy) for x,dy in points],c,8)
        for i,c in enumerate([6,22,11]):
            a=43-i*6
            h=-19+i*11+bob[t]*3
            wing([(5,6),(a,h),(a-4,h+10),(17,13),(9,13)],c)
            path([48+side*11,y+8,48+side*(a-5),y+h+5],2)
    for i,c in enumerate([6,10,3,13,9]):
        poly([48,y+21,33+6*i,y-7,39+6*i,y-7],c,8)
    poly([33,y-7,40,y-16,56,y-16,63,y-7],11,8)
    poly([43,y-7,48,y-16,53,y-7],2,10)
    shine(36,y-10,t)
    shine(63,y-5,t+5)
    shine(48,y+21,t+8)


@export
def prospector(t):
    y=32+bob[t]
    oval(45,y+9,20,16,15)
    oval(45,y+9,15,10,17)
    oval(45,y+4,6,4,1)
    oval(43,y+2,2,1,6,6)
    for x in [31,57]:
        eye(x,y,t)
        oval(x,54,10,6,16)
        for a in [-6,0,6]:
            poly([x+a-2,55,x+a,62,x+a+2,55],17)
    oval(44,y-11,20,15,4)
    path([30,y-17,36,y-22,47,y-23],3,2)
    box(20,y-10,50,6,3)
    oval(48,y-13,9,9,19)
    oval(48,y-13,6,6,3 if t in [6,8] else 2)
    for x,z in [(15,13),(75,27),(84,17)]:
        shine(x,z,t+x)
    if t in [3,4,5,9,10,11]:
        path([60,y-17,82,y-25],3)
        path([61,y-14,90,y-17],2)


@export
def mapmouse(t):
    y=28+bob[t]
    path([70,52,87,44,91,34,89,30+bob[t],85,30+bob[t]],15,2)
    for x in [34,61]:
        oval(x,y-10,11,11,16)
        oval(x,y-10,7,7,6,15)
    oval(47,y,16,15,17)
    eye(40,y-2,t)
    eye(54,y-2,t)
    oval(47,y+4,3,2,1)
    poly([11,34,45,40,78,30,80,54,46,61,13,55],15)
    poly([14,31,46,37,75,28,77,51,46,58,16,52],2)
    path([46,37,46,58],16)
    for i in range(3):
        path([21,37+i*5,39,41+i*5],16)
    path([55,50,55,44,66,40,63,36],12)
    path([66,44,71,48],5)
    path([66,48,71,44],5)
    for x in [19,73]:
        oval(x,44,5,4,17)
    shine(19,21,t)
    shine(78,11,t+4)


@export
def royal(t):
    y=bob[t]+23
    box(16,y,64,35,8)
    box(19,y+3,58,27,7)
    box(22,y+5,52,20,3)
    box(34,y+27,27,5,9)
    for x in [33,62]:
        oval(x,y+15,9,9,1)
        oval(x,y+15,6,6,22)
        for i in range(3):
            a = i*2*pi/3+t*pi/12
            path([x,y+15,x+round(5*cos(a)),y+15+round(5*sin(a))],8,2)
    poly([29,y,24,y-16,38,y-8,47,y-20,56,y-8,70,y-16,66,y],3)
    for x in [34,47,61]:
        oval(x,y-4,3,3,5)
    shine(48,y-18,t)
    shine(25,y-15,t+4)
    shine(69,y-16,t+8)
    path([42,y+16,47,y+19,51,y+16],7,2)


@export
def fieldtrip(t):
    y=24+bob[t]
    for i in range(4):
        x=(i*23-5*t)%96
        oval(x,12+10*(i%2),6,3,2,20)
    box(14,y-4,58,30,3)
    box(69,y+7,14,19,4)
    box(15,y+16,67,3,1)
    for i in range(4):
        box(18+13*i,y,12,13,10)
        path([19+13*i,y+5,23+13*i,y+1],11,2)
    box(9,y+22,78,5,18)
    for x in [25,68]:
        oval(x,y+25,9,9,1)
        oval(x,y+25,5,5,18)
        a=t*pi/3
        oval(x+round(3*cos(a)),y+25+round(3*sin(a)),1,1,2)
    eye(76,y+8,t)
    path([31,y+7,36,y-15,45,y-9,52,y-13,58,y+7,31,y+7],1,2)
    poly([31,y+7,36,y-15,45,y-9,52,y-13,58,y+7],6)
    eye(39,y,t)
    eye(50,y,t)
    path([35,y-3,32,y-3,32,y-8],7)
    shine(87,y+15,t)


@export
def helpme(t):
    y=13+bob[t]
    box(26,y,43,40,9)
    box(32,y,28,13,22)
    box(50,y+2,6,9,8)
    box(31,y+17,33,23,2)
    eye(40,y+23,t)
    eye(55,y+23,t)
    oval(48,y+32,3,4,7)
    for s in [-1,1]:
        x=47+s*21
        path([x,y+29,x+8*s,y+31,x+18*s,y+13+bob[t]*3],1,3)
        oval(x+s*18,y+13+bob[t]*3,4,4,22)
    for x in [15,75]:
        path([x,7,x+2,13],3,2)
        path([x-6,12,x-3,15],3,2)
    shine(48,6,t)


@export
def broken(t):
    y=8+bob[(2*t)%12]
    for s in [-1,1]:
        x=47+8*s
        u=x+s*bob[t]*4
        path([x,y+31,u,54],1,3)
        oval(u+4,56,9,4,5)
    poly([26,y,57,y,69,y+12,69,y+34,26,y+34],2)
    poly([57,y,57,y+12,69,y+12],18)
    poly([29,y+31,40,y+17,50,y+26,55,y+22,65,y+31],13)
    path([30,y+5,38,y+13,30,y+13,38,y+5],5,2)
    eye(45,y+12,t)
    path([32,y+30,22,y+23,14,35-bob[t]*4],1,2)
    oval(14,35-bob[t]*4,4,4,11)
    path([70,y+19,80,y+25,84,35+bob[t]*4],1,2)
    oval(84,35+bob[t]*4,4,4,11)

