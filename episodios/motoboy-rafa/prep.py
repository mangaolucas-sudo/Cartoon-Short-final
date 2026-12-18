import sys, os, json, itertools, numpy as np, cv2, subprocess
sys.path.insert(0, '/root/.claude/plugins/synced/e26400b0-ea0b-4a75-87e8-172908cbfb01_a1374c01-66e3-44fa-a152-e22f85a69864/bento-personagem/skills/bento-personagem/scripts')
import montar_rosto as mr
A = 'app/public/bento'
os.makedirs(f'{A}/faces', exist_ok=True)
# 1) faces pre-assembled (copies; originals untouched)
eyes = ['aberto','arregalado','olhando_cima','ironico','piscando','triste']
brows = ['neutra','levantada','surpresa','ironica','brava','triste']
mouths = ['A','E','O','fechada','sorriso_aberto','triste']
for e,b,m in itertools.product(eyes,brows,mouths):
    p=f'{A}/faces/{e}_{b}_{m}.png'
    if os.path.exists(p): continue
    img = mr.montar(A, e, b, m)
    img = cv2.resize(img, (round(img.shape[1]*0.6), round(img.shape[0]*0.6)), interpolation=cv2.INTER_AREA)
    cv2.imwrite(p, img)
# 2) forearms without hand (crop at cuff)
for i in (1,2,3):
    im = cv2.imread(f'{A}/corpo/braco{i}_antebraco_com_mao.png', -1)
    cv2.imwrite(f'{A}/corpo/braco{i}_antebraco_sem_mao.png', im[:120])
# 3) voice envelope per frame (30fps)
subprocess.run(['ffmpeg','-loglevel','error','-y','-i','voice.mp3','-ac','1','-ar','24000','work/v24.wav'],check=True)
import soundfile as sf
x,sr = sf.read('work/v24.wav'); hop = sr//30
n = int(np.ceil(len(x)/hop)); env=[]
for i in range(n):
    s=x[i*hop:(i+1)*hop]; env.append(float(np.sqrt((s**2).mean())) if len(s) else 0)
env=np.array(env); env=env/np.percentile(env,95)
json.dump([round(min(v,1.5),3) for v in env], open('app/src/envelope.json','w'))
print('frames', n)
