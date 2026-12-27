"""Hand-pixelled ring badges. Run with Python and Pillow."""
from functools import partial
from resident_pixels import draw as render, oval, rect, path, shape, spark, bob, wheel
draw=partial(render, folder="barn-war")

@draw
def barn(t):
    rect(23,27,65,36,5)
    for x in range(26,88,8):
        path([x,32,x,60],6,2)
    shape([13,32,25,15,55,3,85,15,98,32],16)
    path([13,32,25,15,55,3,85,15,98,32],25,4)
    for x in [39,71]:
        wheel(x,42,13,t,4)
    rect(49,13,13,12,3)
    for x in [12,98]:
        y=49+bob[t]*3
        oval(x,y,5,3,3)
        path([x+4,y,x+4,y-13,x+10,y-10],3,2)
    spark(76,8,t)

@draw
def bite(t):
    y=12+bob[t]*2
    shape([14,y+9,28,y-5,53,y,78,y-5,98,y+9],20)
    for x in range(20,94,12):
        shape([x,y+9,x+6,y+22,x+12,y+9],2)
        shape([x,55,x+6,43,x+12,55],2)
    shape([14,55,95,55,63,67,38,67],5)
    rect(33,27,47,20,8)
    for x in [45,68]:
        wheel(x,37,8,t,14)
    spark(95,37,t)

@draw
def barnbeat_ben(t):
    y=31+bob[t]
    rect(19,y-14,74,36,4)
    rect(24,y-11,64,26,25)
    for x in [39,72]:
        wheel(x,y,10,t,9)
        path([x,y+22,x,62,x+8,62],1,4)
    path([45,y+9,53,y+13,61,y+9],5,2)
    for s in [-1,1]:
        x=56+s*37
        path([x,y+7,x+9*s,y+1,x+14*s,y-8+bob[t]*3],1,3)
    spark(35,9,t)

@draw
def rhymetape_rico(t):
    for s in [-1,1]:
        x=56+s*(15+4*abs(bob[t]))
        oval(x,40,13,14,18)
        for i in range(4):
            a=x+s*(i*6-9)
            rect(a-3,13+i*3,7,25-i*3,18)
        oval(x-10*s,42,6,9,18)
        rect(x-11,52,23,11,19)
    spark(55,10,t+3)
    spark(55,55,t+9)

@draw
def subbass_simon(t):
    rect(30,5,53,61,10)
    rect(34,8,45,18,2)
    rect(34,29,45,34,22)
    rect(38,12,4,10,23)
    r=12+bob[t]
    oval(57,46,r,r,8)
    oval(57,46,r-5,r-5,11)
    for s in [-1,1]:
        x=56+36*s
        path([x,20,x+s*abs(bob[t])*3,39,x,56],14,3)
    spark(66,16,t)

@draw
def safetypin_sid(t):
    y=34+bob[t]
    shape([32,y+3,17,y-17,44,y-11,72,y-22,68,y+7],5)
    rect(25,y-9,56,34,2)
    for x in [39,66]:
        path([x-6,y-5,x+6,y+6,x-6,y+6,x+6,y-5],1,3)
    path([34,y+15,45,y+12,55,y+17,65,y+12,73,y+15],1,3)
    path([11,62,90,10],1,7)
    path([11,62,90,10],20,4)
    spark(94,13,t)

@draw
def tapeattic_tess(t):
    y=33+bob[t]
    path([42,48,19,47,12,28,15,15,29,12,39,22],8,6)
    oval(47,y,19,24,13)
    rect(29,y-9,36,20,29)
    for x in [40,54]:
        oval(x,y-2,3,4,1)
        wheel(x,59,7,t,20)
    oval(47,y+8,4,3-bob[t]//2,1)
    path([63,y,80,y+7,81,55],23,5)
    rect(72,55,25,7,13)
    path([91,y-7,91,y-22,98,y-24],20,3)
    oval(87,y-7,5,4,20)
    spark(69,10,t)

@draw
def lagmaster_99(t):
    rect(24,33,20,31,5)
    rect(26,41,16,11,3)
    shape([19,21,47,21,74,6,74,47,46,32,19,32],5)
    oval(74,26,8,21,4)
    oval(74,26,4,15,1)
    for i in range(3):
        x=84+i*8
        if (t+i)%4:
            path([x,21-i*4,x+5,26,x,31+i*4],3,3)
    spark(16,15,t)

