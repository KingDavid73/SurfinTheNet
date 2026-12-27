"""Rebuild the Orbit clip-art floppy. Python 3 + Pillow, all art drawn here."""
from pathlib import Path
from math import sin, cos, pi
from PIL import Image, ImageDraw, ImageFont

out = Path(__file__).resolve().parents[1] / 'assets/images/gif-bin'
out.mkdir(exist_ok=True)
palette = bytes.fromhex('000000 140c2c ffffff ffff66 ff9900 ff3333 ff66cc 993399 333399 6666ff 33ccff 99ffff 009966 66ff66 ccff99 663300 cc6666 999999 cccccc 333333 006699 ffeebb').ljust(768,b'\0')
font = ImageFont.load_default(size=10)

def ball(x,y,r,c,h=None,edge=1):
    h = r if h is None else h
    d.ellipse((x-r,y-h,x+r,y+h),c,edge)

def line(points,c=1,w=1):
    d.line(points,c,w,joint='curve')

def gem(x,y,r,c):
    ball(x,y,r,c)
    ball(x-r//3,y-r//3,max(1,r//3),2,edge=2)

def star(x,y,r):
    line([x-r,y,x+r,y],3)
    line([x,y-r,x,y+r],2)
    d.point((x,y),2)

def face(x,y):
    for v in (-5,5):
        if i==9:
            line((x+v-3,y,x+v+3,y),1,2)
        else:
            ball(x+v,y,5,2,6)
            ball(x+v+round(2*sin(a)),y,2,1,3)
    line([x-3,y+6,x,y+8,x+3,y+6],1,2)

def wings(x,y):
    for v in [-1,1]:
        t=y-round(9*cos(a*2))
        d.polygon([(x,y),(x+27*v,t-7),(x+24*v,t+1),(x+15*v,t+2),(x+20*v,t+5),(x,y+9)],2,1)

def buddy(name):
    y=23+round(3*sin(a))
    if name=='dialtone':
        wings(32,y)
        d.rounded_rectangle((13,y-9,50,y+12),4,18,1,2)
        line((15,y+9,48,y+9),17)
        for j in range(3):
            ball(18+j*4,y+6,1,13 if (i+j)%4==0 else 12)
        face(36,y-2)
        line((43,y-8,48,6,56,6),1,2)
        star(56,6,2+i%4)
    elif name=='moonmilk':
        for j in range(5): star(7+12*j,6+((j*29)%31),1+(i+j)%4)
        ball(32,y,18,4)
        ball(32,y,16,3,edge=3)
        ball(22,y-8,4,4,edge=4)
        ball(40,y+8,4,4,edge=4)
        face(32,y-1)
        x=32+round(26*sin(a))
        if cos(a)>0: ball(x,y+round(9*cos(a)),6,10,3)
    elif name=='screwloose':
        y=23+round(2*sin(2*a))
        for v in (-1,1):
            x=32+v*22
            h=y+round(9*cos(2*a)*v)
            line((32,y+6,x,h),1,4)
            line((32,y+6,x,h),17,2)
            ball(x,h,6,18)
            d.rectangle((x-2,h-6,x+2,h-1),1)
        d.polygon([(17,y-6),(25,y-14),(39,y-14),(47,y-6),(47,y+8),(39,y+15),(25,y+15),(17,y+8)],17,1)
        ball(32,y,13,18)
        face(32,y-2)
    elif name=='ghostwriter':
        d.polygon([(14,y),(50,y),(53,y+18),(43,y+14),(37,y+19),(29,y+14),(18,y+19)],11,8)
        ball(32,y-3,17,11,15,8)
        face(32,y-4)
        x=39+round(7*cos(a))
        line((x,y+16,x+14,y-7),1,6)
        line((x,y+15,x+14,y-7),4,4)
        ball(x+14,y-7,3,6)
        star(x,y+17,2+i%3)
    elif name=='spudnik':
        for v in (-1,1):
            h=y+round(v*5*sin(a*2))
            line((32,y,32+v*24,h-7),1,3)
            gem(32+v*24,h-7,4,6)
        ball(32,y,16,13,18)
        face(32,y-6)
        ball(32,y+6,27,8,7)
        for j in range(7): gem(11+j*7,y+6,3,3 if j==i%7 else 9)
        for j in range(3): line((26+6*j,y+13,26+6*j,y+14+(i+j*2)%6),4,2)
    elif name=='tapeworm':
        d.rounded_rectangle((3,14,51,43),3,19,1,2)
        d.rectangle((7,17,47,35),6,1)
        for x in (16,38):
            ball(x,26,7,1)
            for j in range(4):
                ball(x+round(4*cos(a+j*pi/2)),26+round(4*sin(a+j*pi/2)),1,2)
        for j in range(8):ball(50+round(6*sin(a+j*.45)),38-4*j,4,13)
        ball(43,y-10,11,14)
        face(43,y-12)

def rule(name):
    for j in range(31):
        x=6+j*6
        z=round(4*sin(a+j*.62))
        if name=='volts':
            line((x-6,9+round(6*sin(a+(j-1)*2)),x,9+round(6*sin(a+j*2))),10,3)
            line((x-6,9+round(6*sin(a+(j-1)*2)),x,9+round(6*sin(a+j*2))),2)
        elif name=='pearls':
            gem(x,9+z,3,6 if j%2 else 9)
        elif name=='wildflowers':
            line((x-6,12,x,12),12,2)
            if j%3==1:
                for u,v in [(-3,0),(3,0),(0,-3),(0,3)]: ball(x+u+z//2,8+v,2,6 if j%2 else 2,edge=7)
                ball(x+z//2,8,2,3)
        elif name=='spikes':
            d.polygon([(x-5,16),(x,6+z),(x+4,16)],5,1)
            line((x,15,x,10+z),3,2)
        elif name=='wavefile':
            h=round(2+abs(sin(j*2+a)*cos(j*.16+a))*6)
            d.rectangle((x-2,9-h,x+1,9+h),13 if j%4 else 10,1)
        elif name=='chase':
            d.polygon([(x-4,3),(x+2,9),(x-4,15),(x,15),(x+6,9),(x,3)],3 if (j-i)%6<3 else 1)
    if name in ('pearls','volts'):star(8+i*16,9,5)

def dot(name):
    if name=='pointer':
        x=round(2*sin(a))
        d.polygon([(2+x,5),(10+x,5),(10+x,2),(17+x,10),(10+x,17),(10+x,14),(2+x,14)],3,1)
        line((4+x,7,11+x,7),2)
    if name=='planet':
        gem(10,10,7,9)
        line((1,14,9,12,18,6),3,2)
        star(10+round(8*cos(a)),10-round(4*cos(a)),2)
    if name=='ruby':
        r=2+round(abs(sin(a))*6)
        d.polygon([(10-r,10),(10,1),(10+r,10),(10,18)],5,1)
        d.polygon([(10-r,10),(10,3),(10,10)],6)
        star(10,5,1+i%3)
    if name=='note':
        y=12+round(2*sin(a))
        ball(7,y,5,6,3)
        line((11,y,11,y-9,17,y-6),7,3)
        star(4,5,2+i%2)
    if name=='spark':
        star(10,10,round(6+3*cos(a)))
        gem(10,10,3,4)
    if name=='mouse':
        x=round(2*sin(a))
        d.polygon([(4+x,2),(4+x,16),(8+x,12),(12+x,18),(14+x,17),(11+x,11),(17+x,11)],2,1)
        if i<6:star(5,4,1+i//2)

def badge(name):
    label,bg,fg={'digging':('BUILDING',3,1),'onair':('ON AIR',1,6),'orbit':('ORBIT 95',8,11),'mute':('NO MIDI',1,13),'dub':('TAPE TREE',6,1),'best':('640 x 480',20,2)}[name]
    d.rectangle((0,0,87,30),bg,1,2)
    line((1,29,1,1,86,1),18)
    d.fontmode='1'
    d.text((30,9),label,fg,font=font,stroke_width=0)
    if name=='digging':
        for j in range(10):
            x=(j*10+i*2)%96-7
            line((x,27,x+3,23),1,4)
        line((8,8,17,17,20,9+round(5*sin(a))),1,3)
        ball(8,6,3,4)
    elif name=='dub':
        d.rectangle((4,7,27,23),19,1)
        for x in [10,21]:
            ball(x,14,4,2)
            line((x,14,x+round(3*sin(a)),14+round(3*cos(a))),1,2)
    elif name=='onair':
        ball(15,15,8,5 if i<9 else 16)
        ball(13,12,2,2,edge=2)
    elif name=='orbit':
        gem(15,15,9,10)
        ball(15+round(11*cos(a)),15+round(7*sin(a)),3,3)
    elif name=='mute':
        ball(12,19,5,2,3)
        line((16,19,16,8,22,10),2,3)
        line((5,24,24,6),5,3)
        star(6+i,23-i,2)
    else:
        d.rectangle((5,6,26,22),17,2)
        d.rectangle((8,9,23,19),1)
        line((9,10+i%9,22,10+i%9),13)
        line((9,24,22,24),18,2)

for draw,size,names in [
    (buddy,(64,48),'dialtone moonmilk screwloose ghostwriter spudnik tapeworm'),
    (rule,(192,18),'volts pearls wildflowers spikes wavefile chase'),
    (dot,(20,20),'pointer planet ruby note spark mouse'),
    (badge,(88,31),'digging onair orbit mute dub best')]:
    for name in names.split():
        frames=[]
        for i in range(12):
            a=i*pi/6
            frame=Image.new('P',size)
            frame.putpalette(palette)
            d=ImageDraw.Draw(frame)
            draw(name)
            frames.append(frame)
        frames[2].save(out/(name+'.png'),transparency=0)
        frames[0].save(out/(name+'.gif'),save_all=True,append_images=frames[1:],loop=0,
                       duration=125 if draw!=dot else 155,disposal=2,transparency=0,optimize=True)

