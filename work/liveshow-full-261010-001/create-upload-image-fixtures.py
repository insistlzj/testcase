from pathlib import Path
from PIL import Image,ImageDraw
import hashlib,json,shutil
family=Path('work/liveshow-full-261010-001')
names=['U1.jpg','U1-new.jpg','U2.jpg','U3.jpg','U4.jpg','H1.jpg','G1.jpg','M1.jpg','O1.jpg','D1.png','M1.png','G1.png','Cover1.jpg','P1.jpg','P2.jpg','P3.jpg','V1.mp4','ktp正甲.png','ktp反甲.png','sim正甲.png','sim反甲.png','背景甲.png','背景乙.png','头像甲.png','头像乙.png','原头像甲.png','本人甲.png','套餐封面甲.png','运营甲.png','photo.png','front.png','back.webp','photo.jpg','公会标志甲.jpg','公会标志乙.png','公会标志丙.webp','公会Logo甲.png','截图甲.jpg','截图乙.jpg','J1.jpg']
names=[n for n in names if n!='V1.mp4']
for end in ['user','guild','admin']:
 contracts=json.loads((family/end/'independent-source-contracts.json').read_text())
 text='\n'.join(json.dumps(x.get('用例契约',{}),ensure_ascii=False) for x in contracts['场景契约'] if not x['尚缺内容'])
 root=family/end/'test-fixtures';rows=[]
 for i,name in enumerate(names):
  if name not in text:continue
  p=root/name
  if p.exists():
   if not name.endswith('.mp4'):Image.open(p).verify()
  elif name.endswith('.mp4'):shutil.copyfile('/private/tmp/liveshow-fixture-V1.mp4',p)
  else:
   im=Image.new('RGB',(512,512),((i*43+40)%220,(i*71+60)%220,(i*31+80)%220));draw=ImageDraw.Draw(im)
   draw.rectangle((40,40,472,472),outline='white',width=8)
   draw.text((65,120),'QA TEST FIXTURE '+str(i+1),fill='white')
   draw.text((65,155),'UPLOAD / SNAPSHOT COMPARISON',fill='white')
   if name.startswith(('ktp','sim')) or name in ['front.png','back.webp']:draw.text((65,190),'NOT A REAL ID DOCUMENT',fill='white')
   draw.ellipse((160,250,350,440),fill='white');im.save(p)
  rows.append({'文件名':name,'路径':str(p),'SHA256':hashlib.sha256(p.read_bytes()).hexdigest(),'字节数':p.stat().st_size,'用途':'字段上传、资源区分和原始素材比对；不定义业务规则'})
 (root/'fixture-index.json').write_text(json.dumps({'说明':'本轮创建的可解码图片；视频样本须按用例要求另行准备，未声称本地生成视频成功。证件位置图片明显标记为测试素材，不是真实证件；真实身份审核场景仍须配置受控测试身份或使用授权测试证件，本素材不证明审核结果。','素材':rows},ensure_ascii=False,indent=2)+'\n')
 print(end,len(rows))
