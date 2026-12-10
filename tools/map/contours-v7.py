import json,math,os,sys
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
# v7 ?map=p (9 Dec 2026): the elevation of the bake-v7 sheet drawn as isolines (the Pinterest "Amsterdam" reference: the map built from thin contour lines).
# Terrain Tiles z6, x 8-20, y 21-29. Charlotte's town data is not rebuilt (its inputs are TIGERweb queries, see README):
# only the bounds in charlotte.json are rewritten.
# python3 contours-v7.py <folder with dem/> <assets/map folder>   (needs numpy, shapely 2, contourpy)
G=sys.argv[1].rstrip('/')+'/'; OUT=sys.argv[2].rstrip('/')+'/'
CX,CY=585,445
r=math.radians;s0=math.sin(r(29.5));n=(s0+math.sin(r(45.5)))/2;c=1+s0*(2*n-s0);r0=math.sqrt(c)/n
def raw(l,p):
    q=math.sqrt(max(0,c-2*n*math.sin(p)))/n; return q*math.sin(l*n), r0-q*math.cos(l*n)
cx,cy=raw(r(-0.6),r(38.7))
def proj(lon,lat):
    x,y=raw(r(lon+96),r(lat)); return 487.5+1300*(x-cx)-CX, 305-1300*(y-cy)-CY
# ---- check against the existing data
# ---- elevation mosaic z6
Z=64;X0,X1,Y0,Y1=8,20,21,29
M=np.zeros(((Y1-Y0+1)*256,(X1-X0+1)*256),np.float32)
for x in range(X0,X1+1):
    for y in range(Y0,Y1+1):
        a=np.asarray(Image.open(f'{G}dem/{x}-{y}.png').convert('RGB')).astype(np.float32)
        M[(y-Y0)*256:(y-Y0+1)*256,(x-X0)*256:(x-X0+1)*256]=a[...,0]*256+a[...,1]+a[...,2]/256-32768
BX=(-780,540);BZ=(-470,430);W=2816;H=int(round(W*(BZ[1]-BZ[0])/(BX[1]-BX[0])))
xs=BX[0]+(np.arange(W)+.5)/W*(BX[1]-BX[0]); zs=BZ[0]+(np.arange(H)+.5)/H*(BZ[1]-BZ[0])
X,Zz=np.meshgrid(xs,zs)
rx=(X+CX-487.5)/1300+cx; ry=(305-(Zz+CY))/1300+cy
rho=np.sqrt(rx**2+(r0-ry)**2); th=np.arctan2(rx,r0-ry)
lon=np.degrees(th/n)-96; lat=np.arcsin(np.clip((c-(rho*n)**2)/(2*n),-1,1))
px=((lon+180)/360*Z-X0)*256-.5; py=((1-np.arcsinh(np.tan(lat))/math.pi)/2*Z-Y0)*256-.5
px=np.clip(px,0,M.shape[1]-2);py=np.clip(py,0,M.shape[0]-2)
i=px.astype(int);j=py.astype(int);fx=px-i;fy=py-j
E=M[j,i]*(1-fx)*(1-fy)+M[j,i+1]*fx*(1-fy)+M[j+1,i]*(1-fx)*fy+M[j+1,i+1]*fx*fy
E=np.maximum(E,0)
def blur(a,s):
    k=int(s*3);g=np.exp(-.5*(np.arange(-k,k+1)/s)**2);g/=g.sum()
    p=np.pad(a,((0,0),(k,k)),'edge');a=np.apply_along_axis(lambda m:np.convolve(m,g,'valid'),1,p)
    p=np.pad(a,((k,k),(0,0)),'edge');return np.apply_along_axis(lambda m:np.convolve(m,g,'valid'),0,p)
import contourpy
from shapely.geometry import LineString
# a coarser grid than the relief (the lines are drawn at up to ~6 px per map unit, so ~1 unit per cell is enough), smoothed so the lines flow
E=blur(E[::2,::2],2.2); xs2=xs[::2]; zs2=zs[::2]
# levels: dense where the frame looks (the Piedmont, the Appalachians, the Minnesota plain), sparser up high
LV=list(range(60,700,40))+list(range(750,1600,75))+list(range(1700,4400,200))
gen=contourpy.contour_generator(xs2,zs2,E,line_type='Separate')
KEEP=(-330,520,-480,120)   # the part of the sheet any view frames (map.js WHOLE and the chosen states, phones included)
lines=[]
for li,lv in enumerate(LV):
    for seg in gen.lines(lv):
        if len(seg)<4: continue
        ls=LineString(seg).simplify(.35)
        if ls.length<10: continue
        b=ls.bounds
        if b[2]<KEEP[0] or b[0]>KEEP[1] or b[3]<KEEP[2] or b[1]>KEEP[3]: continue
        lines.append([li,[round(v*4) for p in ls.coords for v in p]])
json.dump({'scale':.25,'levels':LV,'lines':lines},open(OUT+'contours.json','w'),separators=(',',':'))
print(len(lines),'lines',os.path.getsize(OUT+'contours.json')//1024,'KB')
