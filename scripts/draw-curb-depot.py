"""Orbit residents' tiny transparent animations. Run with Python and Pillow."""
from functools import partial
from math import sin, cos, pi
from resident_pixels import draw as render, oval, rect, path, shape, spark, bob, wheel

draw = partial(render, folder="curb-depot")

@draw
def alley(t):
    # A cut-out of the pirate cat on Dee's deck
    y=40-max(0, -bob[t])*4
    path([55,y,26,y-1,18,y-14,24,y-21,29+bob[t],y-17],1,6)
    oval(48,y,17,10,1)
    shape([47,y-5,46,y-25,56,y-19,67,y-19,78,y-25,77,y-4,65,y+2],1)
    path([48,y-19,52,y-17,72,y-13,76,y-11],2,2)
    oval(56,y-12,6,6,24,2)
    oval(69,y-11,4,4 if t!=9 else 1,3)
    path([69,y-14,69,y-9],1,2)
    path([59,y-4,63,y-2,67,y-5],2)
    for x in [38,51,69]:
        oval(x,y+10,5,3,2)
    for x in [37,70]:
        wheel(x,y+20,5,t,4)
    path([14,y+9,25,y+14,82,y+14,96,y+6+bob[t]],1,6)
    path([14,y+7,25,y+12,82,y+12,96,y+4+bob[t]],5,2)
    for x in [13,79]:
        path([x,67,x+16,67],1,2)
    spark(90,20,t)

@draw
def mud(t):
    # Cole insists the big sprocket is the sun
    y=38+bob[t]
    for i in range(12):
        a=(i+t/3)*pi/6
        path([54+20*cos(a),y+20*sin(a),54+30*cos(a),y+30*sin(a)],1,8)
        path([54+20*cos(a),y+20*sin(a),54+29*cos(a),y+29*sin(a)],4,5)
    oval(54,y,24,24,4)
    oval(54,y,20,20,3)
    path([25,y-4,46,y-4,54,y,61,y-4,83,y-4,74,y+7,60,y+7,54,y+2,49,y+7,33,y+7],1,4)
    path([34,y-4,47,y-4,44,y+2,36,y+2],8,5)
    path([64,y-4,76,y-4,72,y+2,64,y+2],8,5)
    for x in [38,68]:
        path([x,y+3,x+6,y-4],2,2)
    path([46,y+11,56,y+14,65,y+10],1,2)
    for i in range(4):
        v=(t+3*i)%12
        oval(8+v*2,62-3*v,2,3,17)
    spark(86,16,t)

@draw
def deck(t):
    rect(10,9,92,55,1)
    rect(13,12,86,42,9)
    rect(16,15,80,36,8)
    rect(17,17,78,7,11,11)
    rect(17,25,78,3,20,20)
    rect(40,31,32,13,22)
    for x in [32,80]:
        wheel(x,37,12,t,19)
    path([20,60,24,55,89,55,93,60],23,3)
    for x in [25,33,80,88]:
        rect(x,56,4,5,1)
    if t%6<4:
        oval(21,20,2,2,5)
    spark(94,10,t+2)

@draw
def buoy(t):
    # Ty's dawn patrol
    y=38+bob[t]
    oval(48,35,30,28,4)
    oval(48,35,27,25,3,3)
    for i in [0,3,7,12]:
        path([12,38+i,84,38+i],26,2)
    shape([5,54,26,48,76,46,100,40,92,57,65,62,16,61],12)
    shape([33,y+14,47,y+2,49,y-8,62,y-10,69,y+12],23)
    oval(56,y-10,16,13,23)
    oval(67,y-6,10,6,22)
    oval(72,y-9,4,2,1)
    oval(57,y-13,3,3,1)
    oval(58,y-14,1,1,2,2)
    for i in [-3,0,3]:
        path([68,y-5,84,y-5+i],1)
    path([49,y+3,38,y+12,27,y+5+bob[t]*2],1,8)
    path([49,y+3,38,y+12,27,y+5+bob[t]*2],23,5)
    for i in range(4):
        x=10+21*i+t%6
        path([x,58,x+6,55+bob[t],x+13,58],11,2)
    spark(88,28,t)

@draw
def gate(t):
    for x in [16,96]:
        rect(x-3,26,7,38,23)
    rect(9,11,94,32,24)
    rect(12,14,88,26,1)
    for i in range(5):
        c=(14 if t>=9 else 5 if t>=i*2 else 6)
        x=22+17*i
        oval(x,27,7,8,c,23)
        if c!=6:
            oval(x-2,24,2,2,2,2)
    for i in range(8):
        for j in range(2):
            c=1 if (i+j)%2 else 2
            rect(28+i*7,46+7*j,7,7,c,c)
    spark(103,9,t+3)

@draw
def scooter(t):
    y=24+bob[t]
    for i in range(4):
        x=15+(t*4+i*22)%84
        path([x,67,x+6,67],19,2)
    wheel(33,56,8,t,14)
    wheel(86,56,8,t,14)
    path([26,49,75,49,84,20,84,7,73,7,92,7],1,7)
    path([26,49,75,49,84,20,84,7,73,7,92,7],11,3)
    path([32,y,18,y-6,12,y-2],1,5)
    oval(50,y,20,18,14)
    shape([31,y+5,28,y-6,36,y-18,54,y-21,67,y-16,79,y-5,34,y-4],19)
    path([40,y-14,52,y-18,60,y-15],21,3)
    for x in [51,63]:
        oval(x,y+2,5,6,2)
        oval(x+2,y+1,2,3,1)
    path([46,y+9,58,y+13,65,y+9],1,2)
    path([36,y+4,25,y+12,13,y+9-bob[t]],1,4)
    path([45,y+16,40,46,50,46,60,y+16,64,46,70,46],1,4)
    path([69,y+5,75,y+10,84,10],1,3)
    spark(19,15,t)

@draw
def riviera(t):
    y=43+bob[t]
    oval(56,36,50,30,8,31)
    oval(56,36,47,27,12,25)
    oval(37,25,8,8,25)
    shape([20,44,39,39,52,34,75,34,66,40,95,43,80,50,30,50],9)
    shape([28,y,83,y,74,y+9,38,y+9],25)
    path([53,y,53,y-26],1,2)
    shape([50,y-23,50,y-2,33,y-2],2)
    shape([56,y-21,56,y-2,76,y-2],3)
    for i in range(4):
        x=27+i*14+t%5
        path([x,54,x+6,52+bob[t]//2,x+11,54],10,2)
    spark(89,26,t)
    spark(24,38,t+6)

@draw
def hog(t):
    y=34+bob[t]
    for side in [-1,1]:
        x=56+side*24
        for i in range(3):
            shape([x,y+6*i-9,x+side*(29-i*6),y+6*i-17,x+side*(22-i*6),y+6*i-7,x,y+6*i+2],22)
        oval(x,y-15,6,6,23)
        path([x,y-11,x,y+6],1,3)
        oval(x,y+6,4,4,4 if t%6<3 else 6)
    oval(56,y,25,23,26)
    for x in [40,72]:
        shape([x-5,y-12,x-7,y-27,x+7,y-18,x+6,y-12],7)
    path([34,y-4,46,y,55,y-3,65,y,77,y-4],1,8)
    for x in [44,65]:
        path([x,y-4,x+3,y],2,2)
    oval(56,y+11,15,10,7)
    for x in [50,62]:
        oval(x,y+11,3,4,6)
    spark(81,14,t+3)

def lemon(x,y,t):
    oval(x,y,19,17,3)
    shape([x-4,y-16,x+5,y-25,x+14,y-24,x+5,y-16],15)
    for a in [-6,6]:
        oval(x+a,y-4,3,4 if t!=9 else 1,1)
    path([x-7,y+4,x-1,y+8,x+6,y+4],1,2)

@draw
def dot97(t):
    y=34+bob[t]
    for s in [-1,1]:
        path([56+18*s,y,56+28*s,y+3,56+39*s,y-7-bob[t]*2],1,2)
        oval(56+39*s,y-7-bob[t]*2,4,4,2)
        path([56+7*s,y+14,56+11*s,59,56+20*s,59+bob[t]*s],1,3)
    lemon(56,y,t)
    spark(29,16,t)
    spark(86,51,t+4)

@draw
def dot99(t):
    y=36+bob[t]
    for s in [-1,1]:
        for i in range(3):
            x=56+s*(47-7*i)
            shape([56,y,x,y-18-bob[t]+i*11,x-s*6,y-4+i*11,56,y+16],2,19)
    lemon(56,y,t)
    oval(56,y-24,17,4,3,31)
    oval(56,y-24,12,1,25,25)
    shape([27,y+12,39,y+10,56,y+15,73,y+10,86,y+12,83,y+27,56,y+24,29,y+27],7)
    spark(17,14,t)
    spark(93,50,t+5)

@draw
def nell(t):
    # A family tree with a very confident identification
    rect(26,25,57,34,18)
    for x in [31,49,67]:
        rect(x,28,12,19,2)
        oval(x+6,35,4,4,23)
        oval(x+6,44,5,3,23)
    y=40+bob[t]
    path([75,49,90,44,94+bob[t]*2,26],1,7)
    path([75,49,90,44,94+bob[t]*2,26],2,4)
    oval(58,y+11,24,9,2)
    oval(46,y,17,15,17)
    for x in [31,59]:
        oval(x,y+1,5,12,16)
    oval(37,y+7,11,7,2)
    oval(30,y+5,5,4,1)
    oval(43,y-3,2,3,1)
    path([43,y+13,56,y+10],5,3)
    for x in [44,72]:
        oval(x,y+18,5,4,17)
    spark(18,24,t)

@draw
def freight(t):
    for i in range(3):
        v=(t+i*4)%12
        oval(74-v*3,22-v*2,3+v//3,3+v//3,22,23)
    for i in range(8):
        rect(2+i*13+(t%6)*2,61,6,6,16)
    path([1,61,110,61],24,3)
    rect(10,37,32,15,13)
    oval(23,34,11,6,17)
    for x in [15,34]:
        oval(x,55,5,5,1)
    rect(43,19,23,32,6)
    rect(40,17,29,5,4)
    rect(47,24,14,12,11)
    rect(65,33,30,18,13)
    shape([79,34,72,18,89,18,84,34],1)
    shape([95,46,107,59,90,59],5)
    oval(96,38,4,4,3)
    for x in [52,72,87]:
        wheel(x,52,9,t,5)
    path([51,52+bob[t],89,52+bob[t]],22,3)
    spark(100,31,t)

@draw
def snack(t):
    y=38+bob[t]
    shape([32,y,9,y-14+bob[t],11,y+15+bob[t]],14)
    shape([29,y-7,40,y-21,43,y-17,52,y-24,66,y-10],13)
    oval(53,y,27,15,14)
    oval(60,y+5,19,10,25,25)
    for i in range(3):
        path([35+i*8,y-9,38+i*8,y],15,3)
    oval(68,y-6,6,7,2)
    oval(71,y-6,3,3,1)
    oval(80,y+3,4,4 if t%4 else 2,26)
    for i in range(3):
        v=(t+4*i)%12
        oval(88+v,39-3*v,2+v//4,2+v//4,10,12)
    for i in range(4):
        x=10+20*i+t
        path([x,60,x+5,57+bob[t],x+13,60],28,2)



