"""Orbit residents' tiny transparent animations. Run with Python and Pillow."""
from math import sin, cos, pi
from pathlib import Path
from PIL import Image, ImageDraw


# Ink, paper, fire, denim, sea glass, candy, leather and brass
palette = bytes.fromhex("""
000000 160e25 fffff2 ffe14b ff9726 e9392c 871331 f79aaa
212043 455d93 94c2e4 43f3fc 126589 09886a b6fc55 30723b
643429 b46a38 ffbf80 6c42bd e54fc7 e6bbff d5d4c3 838194
333344 fcedbc ff7076 69355d 049ed4 8ceda3 ffffff b19536
""").ljust(768,b"\0")
bob = (0,-1,-2,-3,-2,-1,0,1,2,3,2,1)

def draw(fn, *, folder):
    out = Path(__file__).resolve().parents[1] / "assets/images" / folder
    out.mkdir(exist_ok=True)
    global d
    frames = []
    for t in range(12):
        img = Image.new("P", (112,72))
        img.putpalette(palette)
        d = ImageDraw.Draw(img)
        fn(t)
        frames.append(img)
    frames[0].save(out/(fn.__name__+".png"), transparency=0)
    frames[0].save(out/(fn.__name__+".gif"), save_all=True, append_images=frames[1:],
                   transparency=0, disposal=2, optimize=False, duration=[120]*11+[220], loop=0)
    return fn

def oval(x,y,a,b,c,edge=1):
    d.ellipse((x-a,y-b,x+a,y+b),c,edge)

def rect(x,y,w,h,c,edge=1):
    d.rectangle((x,y,x+w-1,y+h-1),c,edge)

def path(coords,c=1,w=1):
    d.line(coords,c,w,joint="curve")

def shape(coords,c,edge=1):
    d.polygon(coords,c,edge)

def spark(x,y,t):
    n=(0,2,4,6,3,2,0,0,0,0,0,0)[t%12]
    if n:
        path([x-n,y,x+n,y],3)
        path([x,y-n,x,y+n],2)

def wheel(x,y,r,t,c):
    oval(x,y,r,r,1)
    oval(x,y,r-3,r-3,c)
    for i in range(4):
        a=(t+i*3)*pi/6
        path([x,y,x+round((r-4)*cos(a)),y+round((r-4)*sin(a))],2)
    oval(x,y,2,2,1)


