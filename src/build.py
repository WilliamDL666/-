"""打包静态 HTML。只需 Python 3.10+，不下载任何依赖。"""
import re,sys,base64,json
from pathlib import Path
dir=Path(__file__).resolve().parent
def read(name):
    return (dir/name).read_text(encoding='utf-8-sig')
def encode(name):
    return base64.b64encode((dir/name).read_bytes()).decode('ascii')
def image_src(match):
    return "data:image/webp;base64,"+encode('art/'+match[0])
def package(name,preview=False):
    template=read('layout.html')
    for field in ['cover','header','manual','hall','sheets','fx','walk']:
        template=template.replace('@@'+field.upper()+'@@',read(field+'.html'))
    template=template.replace('@@SCRIPTS@@','')
    css='@scope (.veil){\n'+read('kit.css')+'\n}\n'+'\n'.join(read(p+'.css') for p in ['legacy','night','jade','motion','edicts','compact','history','walk','journey','silk'])
    font='brush.woff2' if preview else 'data:font/woff2;base64,'+encode('brush.woff2')
    css=css.replace('brush.woff2',font)
    body=read('head.html')+'<style>'+css+'</style>\n</head><body class="atTitle">\n'+template
    pattern=r'(?<![a-zA-Z0-9_/])(?:art\d+|cover|trial|boat|oath|bowl)\.webp'
    body=re.sub(pattern,(lambda m:'art/'+m[0]) if preview else image_src,body)
    scripts=['core','chronicle','finale','records','music','stage','jade','history','roadbook','scenery','walk','primer','boot']
    def script(p):
        return read(p+'.js').replace('/*@districts*/',read('districts.js')).replace('/*@outings*/',read('outings.js'))
    used=' '.join(script(p) for p in scripts)
    keys=sorted(set(re.findall(r'plates\["(art\d+)"\]',used))|set('youth heir prince exile trial boat oath bowl lights legacy snow dawn'.split()))
    keys += sorted(p.stem for p in (dir/'art').glob('*.webp') if p.stem not in keys and not re.match('art[0-9]',p.stem) and p.stem!='cover')
    assets={k:('art/'+k+'.webp' if preview else encode('art/'+k+'.webp')) for k in keys}
    # 直接双击本地预览文件时，WebGL 无法从相邻文件跨源上传纹理。
    if preview:
        for k in 'walker0 walker1 walker2 walker3 walker4 walker5 walker6 walker7 walker8 walker9 walker10 earth paddy grass books silk slate plum pine ginkgo willow skyDay skyDusk paving boards glazed doors cornice windows'.split():
            assets[k]='data:image/webp;base64,'+encode('art/'+k+'.webp')
    source=[read('three.min.js'),'\n;',read('kit.js'),'\n;(()=>{\n','const plates='+json.dumps(assets,separators=(',',':'))+';']
    if not preview:
        source.append("""for(const key of Object.keys(plates)){
 let b=atob(plates[key]),data=new Uint8Array(b.length);
 for(let i=0; i<b.length; i++)data[i]=b.charCodeAt(i);
 plates[key]=URL.createObjectURL(new Blob([data],{type:'image/webp'}))
}""")
    else:source.append("for(const k in plates)plates[k]=new URL(plates[k],location.href).href;")
    source.extend(script(p) for p in scripts)
    source.append('})();')
    body+='\n<script>\n'+'\n'.join(source).replace('</script>','<\\/script>')+'\n</script>\n<!--\n'+read('OFL.txt')+'\n'+read('three.LICENSE.txt')+'\n-->\n</body></html>'
    # 与初次发行的 Windows 离线版使用相同的换行符，跨平台构建时保持文件一致。
    Path(name).write_text(body,encoding='utf8',newline='\r\n')
    print(Path(name).name,Path(name).stat().st_size)
if __name__=='__main__':package(sys.argv[1] if len(sys.argv)>1 else dir/'帝王养成记·宫阙绘卷.html','--preview' in sys.argv)

