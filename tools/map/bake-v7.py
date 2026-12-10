import json,math,os,sys
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
# v7 (9 Dec 2026): the v5 sheet taken north to 51 N so Minnesota has its relief; the cloud mask covers NC and MN.
# Terrain Tiles z6, x 8-20, y 21-29. Charlotte's town data is not rebuilt (its inputs are TIGERweb queries, see README):
# only the bounds in charlotte.json are rewritten.
# python3 bake-v7.py <folder with dem/> <assets/map folder that holds southeast.json>
G=sys.argv[1].rstrip('/')+'/'; OUT=sys.argv[2].rstrip('/')+'/'
CX,CY=585,445
r=math.radians;s0=math.sin(r(29.5));n=(s0+math.sin(r(45.5)))/2;c=1+s0*(2*n-s0);r0=math.sqrt(c)/n
def raw(l,p):
    q=math.sqrt(max(0,c-2*n*math.sin(p)))/n; return q*math.sin(l*n), r0-q*math.cos(l*n)
cx,cy=raw(r(-0.6),r(38.7))
def proj(lon,lat):
    x,y=raw(r(lon+96),r(lat)); return 487.5+1300*(x-cx)-CX, 305-1300*(y-cy)-CY
# ---- check against the existing data
D=json.load(open(OUT+'southeast.json'));print('check',proj(-80.843,35.227),[x['p'] for x in D['cities'] if x['n']=='Charlotte'])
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
def shade(h,ex):
    cell=(BX[1]-BX[0])/W*4900  # metres per texel
    gz,gx=np.gradient(h*ex,cell)
    az,al=r(34),r(34) # the light stands 34 deg north of west, 34 deg high
    L=np.array([-math.cos(al)*math.cos(az),math.sin(al),-math.cos(al)*math.sin(az)])
    nl=(-gx*L[0]+L[1]-gz*L[2])/np.sqrt(gx**2+gz**2+1)
    return nl/L[1]
S=.6*shade(blur(E,1.1),7)+.4*shade(blur(E,5),13)
S=np.clip(S,0,2.2)
v=np.clip(128+ (S-1)*118,0,255)
# neighbours fade to flat at the border of the sheet
Image.fromarray(v.astype(np.uint8)).save(OUT+'relief.webp',quality=84,method=6)
# ---- soft mask of the five states (clouds are thinner over them)
mw=460;mh=280;im=Image.new('L',(mw*2,mh*2),0);dr=ImageDraw.Draw(im)
for st in D['states'].values():
    for p in st['polys']: dr.polygon([((p[k]-BX[0])/(BX[1]-BX[0])*mw*2,(p[k+1]-BZ[0])/(BZ[1]-BZ[0])*mh*2) for k in range(0,len(p),2)],fill=255)
im.filter(ImageFilter.GaussianBlur(14)).resize((mw,mh)).save(OUT+'mask.webp',quality=80)
# ---- the sheet's bounds go into southeast.json (v7 does not load charlotte.json); charlotte.json is kept in step
D['bounds']=[*BX,*BZ]; json.dump(D,open(OUT+'southeast.json','w'),separators=(',',':'))
C=json.load(open(OUT+'charlotte.json')); C['bounds']=[*BX,*BZ]
json.dump(C,open(OUT+'charlotte.json','w'),separators=(',',':'))
for f in os.listdir(OUT): print(f,os.path.getsize(OUT+f))
