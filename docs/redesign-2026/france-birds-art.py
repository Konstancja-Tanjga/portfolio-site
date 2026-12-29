from PIL import Image
import os,subprocess
Image.MAX_IMAGE_PIXELS=None
for d in ('art/france','art/birds','out/birds'): os.makedirs(d,exist_ok=True)
B=os.path.expanduser('~/Documents/Watercolors')
def find(n):
    r=subprocess.run(['find',B,'-name',n],capture_output=True,text=True).stdout.split('\n'); assert r[0],n; return r[0]
def flat(n):
    m=Image.open(find(n))
    if m.mode=='RGBA': b=Image.new('RGBA',m.size,'white'); b.alpha_composite(m); m=b
    return m.convert('RGB')
def trim(m,t): w,h=m.size; return m.crop((int(w*t[0]),int(h*t[1]),int(w*(1-t[2])),int(h*(1-t[3]))))
out={
 'france/10-chateau-des-ducs-de-bretagne':trim(flat('Chateau Ducs Bretagne.png'),(.004,.004,.004,.004)),
 'france/11-shipyard-of-nantes':trim(flat('Shipyard_Nantes.png'),(.004,.01,.004,.004)),
 'france/12-tuffeau-dwellings-of-saumur':trim(flat('Tuffeau Dwellings of Saumur.png'),(.004,.006,.006,.004)),
 'birds/05-spoonbills-barbate':trim(flat('*20261023_09531965.png'),(.004,.004,.004,.012)),
 'birds/06-kestrel':flat('pustulka_czyste_tlo.png')}
# scanned upright, so turned to landscape; the trim takes off the scanner's bed
for n,f,low in (('birds/07-griffon-vultures','Birds_20261229_21493383.png',.024),('birds/08-double-crested-cormorant','Birds_20261229_21514796.png',.012)):
    out[n]=trim(flat(f).rotate(-90,expand=True),(.012,.026,.004,low))
s=Image.new('RGB',(2000,840),'#a33')
for i,(k,m) in enumerate(out.items()):
    m.thumbnail((3200,3200),Image.LANCZOS); m.save(f'art/{k}.jpg',quality=95); t=m.copy(); t.thumbnail((490,400)); s.paste(t,((i%4)*500+5,(i//4)*420+5)); print(k,m.size)
k=flat('Red kite 3.png'); w,h=k.size; print('kite',w,h)
# her own mockup, cropped around the frame like the others
c=k.crop((int(w*.12),int(h*.16),int(w*.12)+int(h*.77*.8),int(h*.93))); c.thumbnail((2000,2000),Image.LANCZOS); os.makedirs('out/birds',exist_ok=True)
c.save('out/birds/04-red-kite-mockup.jpg',quality=88,optimize=True,progressive=True); 
# the tile is wide and shows the top of a picture, so the thumbnail is a wider crop with the whole bird
t=k.crop((0,int(h*.16),int(h*.77*1.25),int(h*.93))); t.thumbnail((700,700),Image.LANCZOS); t.save('out/birds/04-red-kite-mockup-thumb.jpg',quality=84,optimize=True,progressive=True)
s.save('art.jpg')
