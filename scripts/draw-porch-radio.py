"""A floppy full of homemade art for Cozy Commons and Soundwave."""
from functools import partial
from math import sin, cos, pi
from resident_pixels import draw as render, oval, rect, path, shape, spark, bob, wheel

draw = partial(render, folder="porch-radio")


def eyes(x,y,t,c=1):
    for dx in [-6,6]:
        oval(x+dx,y,2,1 if t==9 else 3,c,c)
    path([x-4,y+5,x,y+8,x+4,y+5],c,2)

@draw
def sprout(t):
    y=25+bob[t]
    rect(35,44,42,8,17)
    shape([38,51,74,51,69,67,43,67],17)
    path([56,43,56,y],15,4)
    for s in [1,-1]:
        shape([55,41,56+s*12,29,56+s*26,28+bob[t],56+s*16,40],29,15)
    for i in range(8):
        a=i*pi/4
        oval(56+int(13*sin(a)),y+int(13*cos(a)),7,7,7,27)
    oval(56,y,12,12,3)
    eyes(56,y-3,t)
    spark(26,18,t)
    spark(88,42,t+6)

@draw
def bell(t):
    y=35+bob[t]
    for x in [36,68]:
        path([x,y+14,x,60,x+9,60],1,4)
    oval(50,y,27,20,5)
    shape([46,y-17,33,y-27,48,y-23,58,y-29,57,y-21,73,y-20,57,y-16,60,y-12],15)
    shape([48,y+14,60,y+14,72,y+31,59,y+29],9)
    path([55,y+17,63,y+15,64,y+21,59,y+23],10,3)
    path([60,y+27,68,y+25],10,2)
    eyes(50,y-2,t)
    path([25,y-4,18,y+4,13,y-6],1,3)
    path([75,y-4,82,y,90,y-11-bob[t]],1,3)
    oval(34,y-8,4,2,26,26)
    spark(87,12,t)

@draw
def stitch(t):
    rect(18,20,32,34,5)
    oval(34,20,19,5,18)
    oval(34,54,19,5,18)
    for i in range(6):
        path([20,23+5*i,47,26+5*i],7)
    path([48,46,53,60,73,60,82,52,94,53],5,2)
    y=33+bob[t]*3
    path([50,35,56,15,81,y-12],5,2)
    path([76,y-16,67,y+17],1,4)
    path([76,y-16,67,y+16],22,2)
    oval(76,y-15,3,4,22)
    oval(76,y-15,1,2,1)
    oval(34,20,4,2,16)
    spark(91,20,t+6)

@draw
def mitten(t):
    y=33+bob[t]
    for x,m,c in [(34,-1,5),(77,1,28)]:
        u=y if m<0 else 66-y
        oval(x,u,15,22,c)
        oval(x+14*m,u+7,7,11,c)
        rect(x-14,u+15,29,10,25)
        for k in range(6):
            path([x-11+k*4,u+17,x-11+k*4,u+22],17)
        eyes(x,u-4,t if m==1 else t-1)
    spark(55,11,t)

@draw
def jay(t):
    y=39+bob[t]
    path([9,65,35,59,74,59,95,57],16,5)
    for x in [47,57]:
        path([x,52,x,60,x+5,60],1,2)
    shape([49,y+1,16,y-4,20,y+4,43,y+12],9)
    oval(53,y,20,15,10)
    shape([55,y-6,42,y-8,28,y+4,49,y+6],9)
    shape([55,y-13,48,y-27,68,y-20,76,y-12],9)
    oval(65,y-10,13,11,28)
    path([54,y-9,76,y-6],1,3)
    oval(69,y-11,3,3,1,2)
    oval(86,y-3,10,9,9,1)
    oval(86,y-3,7,6,28,10)
    shape([75,y-12,87,y-9,75,y-6],4)
    spark(92,12,t)

@draw
def fold(t):
    y=39+bob[t]
    shape([15,y-9,47,y-1,77,y-10,57,y+17,37,y+10],25,27)
    shape([34,y,36,y-22+bob[t]*4,64,y-4],21,27)
    shape([35,y+5,56,y-21+bob[t]*5,65,y+8],7,27)
    shape([57,y+15,76,y-18,89,y-16,97,y-10,78,y-11,71,y+6],20,27)
    oval(82,y-14,1,1,1)
    path([20,y,8,y+3],19)
    spark(23,17,t)
    spark(83,51,t+5)

@draw
def pager(t):
    y=35+bob[t]
    for s in [-1,1]:
        for i in range(3):
            shape([55+s*22,y,55+s*(52-5*i),y-22+i*10-bob[t]*2,55+s*(46-4*i),y-9+i*8,55+s*24,y+14],2,19)
    rect(26,y-18,60,38,27)
    rect(28,y-16,56,34,20)
    rect(32,y-11,48,18,29)
    for i in range(3):
        x=42+i*14
        c=1 if t//3>=i else 13
        shape([x,y+3,x-5,y-2,x-4,y-6,x-2,y-6,x,y-4,x+3,y-6,x+5,y-5,x+5,y-2],c,c)
        rect(35+8*i,y+10,6,4,21)
    oval(76,y+12,4,3,3)
    spark(18,14,t)
    spark(92,53,t+5)

@draw
def cart(t):
    y=32+bob[t]//2
    for x in [39,73]:
        wheel(x,55,8,t,5)
    path([12,14,24,14,33,47,82,47],1,6)
    path([12,14,24,14,33,47,82,47],2,3)
    shape([36,y,33,y-13,42,y-9,45,y-19,54,y-10,63,y-23,65,y-11,77,y-17,72,y],5)
    oval(54,y-4,13,11,2)
    for x in [49,59]:
        oval(x,y-5,3,3,1)
    shape([27,26,92,26,84,44,32,44],1)
    for x in range(35,85,8):
        path([x,28,x-2,42],2,2)
    path([30,34,86,34],2,2)
    spark(92,19,t)

@draw
def furnace(t):
    rect(45,7,44,11,23)
    rect(44,6,16,28,23)
    rect(26,21,59,44,24)
    rect(29,24,53,37,23)
    for i in range(3):
        path([34,28+i*4,76,28+i*4],1,2)
    rect(33,41,45,17,1)
    for i in range(4):
        x=40+10*i
        y=47+bob[(t+i*2)%12]
        shape([x-5,56,x,y,x+5,56],4,5)
    path([89,32,89,17,99,13],3,2)
    oval(86,32,4,3,3,3)
    spark(16,26,t)

@draw
def bus(t):
    y=40+bob[t]//2
    for x in [32,80]:
        wheel(x,54,10,t,28)
    rect(12,y-25,88,38,3)
    rect(16,y-21,80,17,8)
    for x in [22,42,65,84]:
        path([x,y-19,x+3,y-16],11,2)
    path([11,y+3,99,y+3],5,4)
    for x in [32,51,70]:
        rect(x,y-20,3,16,3,3)
    rect(45,y-19,22,32,1)
    z=abs(bob[t])*3
    for x in [45-z,56+z]:
        rect(x,y-19,11,32,23)
        rect(x+2,y-16,7,17,12)
    rect(94,y+3,6,7,2)
    spark(102,37,t)

@draw
def fair(t):
    path([35,63,56,29,79,63],16,5)
    path([20,65,90,65],17,3)
    oval(56,31,26,26,25,16)
    for i in range(8):
        a=(t/12+i)*pi/4
        x,y=56+round(26*sin(a)),31+round(26*cos(a))
        path([56,31,x,y],17,2)
        rect(x-5,y,11,7,[5,28,4,13][i%4])
    oval(56,31,6,6,4)
    spark(17,24,t)
    spark(94,46,t+4)

@draw
def spokes(t):
    wheel(54,35,31,t,12)
    oval(54,35,23,23,24)
    oval(54,35,16,16,8)
    oval(54,35,10,10,3)
    oval(54,35,2,2,1)
    y=26+bob[t]
    path([62,y+11,78,16,95,16],22,5)
    rect(60,y+6,11,7,5)
    for x in [13,96]:
        for i in range(4+bob[t]):
            rect(x,55-i*6,6,4,14 if i<4 else 5)

@draw
def cans(t):
    y=37+bob[t]
    oval(55,y,26,25,19)
    oval(55,y+3,21,21,21)
    path([26,y+5,26,y-14,38,y-27,72,y-27,84,y-13,84,y+5],1,6)
    for x in [27,83]:
        rect(x-7,y-4,15,22,8)
        rect(x-4,y,9,14,3)
    eyes(55,y,t)
    spark(18,16,t+1)
    spark(93,55,t+6)

