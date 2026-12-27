"""Tiny guestbook souvenirs. Run with Python and Pillow."""
from functools import partial
from resident_pixels import draw as render, oval, rect, path, shape, spark, bob, wheel
draw=partial(render, folder="night-mail")

@draw
def mira(t):
    oval(55,34,29,29,11,12)
    oval(66,25,24,24,8,8)
    path([34,24,36,28,40,26],8,2)
    rect(28,43,57,21,23)
    rect(33,47,24,12,8)
    for i in range(3):
        path([62,49+i*4,80,49+i*4],1,2)
    x=45+bob[t]*3
    path([x,48,x,58],14,2)
    spark(68,14,t)
    spark(89,36,t+6)

@draw
def raven(t):
    y=34+bob[t]
    shape([17,57,39,y,62,y,71,54,51,61,37,54],1)
    oval(57,y-6,19,17,8)
    shape([66,y-7,92,y,71,y+4],1)
    oval(62,y-9,5,5,20)
    oval(63,y-9,2,2,1)
    path([41,y-7,28,y+2,17,y-6],19,5)
    for x in [43,57]:
        path([x,55,x,63,x+6,63],4,2)
    oval(14,y-8,9,9,3,4)
    oval(14,y-8,5,5,4)
    spark(12,y-16,t)

@draw
def fax(t):
    y=21+bob[t]*3
    rect(22,19,69,31,23)
    rect(27,24,59,14,22)
    rect(34,7,45,22,2)
    for i in range(3):
        path([39,12+4*i,68,12+4*i],9)
    rect(29,40,54,6,1)
    rect(37,43,38,y,2)
    for i in range(y//5):
        path([42,46+i*5,67,46+i*5],23)
    oval(84,36,2,2,14 if t%6<4 else 5)
    spark(96,24,t)

@draw
def null(t):
    w=22+bob[t]*4
    for x in [56-w-12,56+w]:
        rect(x,16,13,40,6)
        for i in range(6):
            rect(x+3,20+5*i,7,4,2)
    rect(56-w,20,2*w,32,8)
    for i in range(8):
        x=56-w+round(2*w*i/8)
        path([x,21,x,50],11,2)
    for i in [0,6]:
        v=(t+i)%12
        x=82-v*3
        path([x,21-v,x,11-v,x+6,9-v],3,2)
        oval(x-3,21-v,3,2,3,3)

@draw
def keesha(t):
    rect(18,15,76,46,8)
    rect(22,20,68,32,20)
    for x in [36,76]:
        wheel(x,36,11,t,19)
    rect(47,30,18,12,1)
    shape([42,25,36,7,49,16,56,3,64,16,76,7,70,25],3)
    oval(56,19,3,3,5)
    spark(77,7,t)

@draw
def ben(t):
    y=36+bob[t]
    for i in range(3):
        x=23+i*25
        rect(x,y-12,22,30,3)
        for j in range(3):
            rect(x+4,y-7+j*7,14,4,5)
        oval(x+11,y+13,3,3,1)
    rect(13,y-22,86,11,5)
    for i in range(7):
        oval(20+i*12,y-17,3,3,2 if (i+t)%3 else 4)
    path([92,y-2,101,y-2,101,y-15],1,3)
    oval(101,y-15,5,5,5)
    spark(11,43,t)

@draw
def lily(t):
    y=31+bob[t]
    shape([12,51,28,39,54,45,78,35,100,43,98,62,74,56,49,66,26,56,12,63],25)
    path([30,54,40,51,56,58,82,48],5,2)
    oval(54,y,16,15,5)
    shape([39,y+5,54,y+23,69,y+5],5,5)
    oval(54,y,10,10,2)
    for x in [50,58]:oval(x,y,2,3,1)
    spark(81,24,t)

@draw
def rayna(t):
    rect(19,23,74,39,22)
    rect(19,23,74,10,9)
    rect(81,25,8,6,5)
    for x in [32,47]:
        oval(x,45,6,8,2)
        oval(x+bob[t],45,2,3,1)
    path([34,56,40,53,46,56],1)
    x=73+bob[t]*3
    shape([x,36,x,56,x+5,51,x+10,62,x+15,60,x+10,49,x+18,49],2)

@draw
def zack(t):
    rect(24,5,63,61,9)
    rect(37,6,38,21,22)
    rect(58,9,10,15,1)
    rect(30,31,51,35,25)
    for x in [43,68]:
        oval(x,44,7,8,2)
        oval(x+bob[t],44,3,4,1)
    path([49,56,55,59,62,56],1,2)
    spark(91,13,t)

