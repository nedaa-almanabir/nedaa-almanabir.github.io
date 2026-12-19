import re, glob
n=0
for p in glob.glob('*.html')+glob.glob('_layouts/*.html'):
    s=open(p,encoding='utf-8',errors='ignore').read(); o=s
    s=s.replace('<span>الحديث والفقه</span>','<span>الحديث</span>')
    s=s.replace('>الحديث والفقه</a>','>الحديث</a>')
    if s!=o:
        open(p,'w',encoding='utf-8').write(s); n+=1
print('files relabelled', n)
