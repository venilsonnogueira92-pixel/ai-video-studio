#!/usr/bin/env python3
"""Renderiza a cena de teste em MP4 (1080x1920, 30 fps, com audio) com Chromium sem tela + FFmpeg.
Usa o mesmo draw(t) e o mesmo audio (ag) do navegador. Uso: python tools/render_mp4.py [--out arq.mp4] [--frames N]"""
import argparse, base64, pathlib, shutil, subprocess, sys, wave
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
FPS, DUR, SR = 30, 8, 48000

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--out', default=str(ROOT / 'out' / 'cena-teste-nova-qualidade-1080x1920.mp4'))
    ap.add_argument('--frames', type=int, default=FPS * DUR, help='menos quadros = teste rapido')
    ap.add_argument('--crf', type=int, default=18)
    a = ap.parse_args()
    if not shutil.which('ffmpeg'):
        sys.exit('ffmpeg nao encontrado no PATH')
    out = pathlib.Path(a.out); out.parent.mkdir(parents=True, exist_ok=True)
    wav = out.with_suffix('.wav')
    with sync_playwright() as p:
        br = p.chromium.launch(args=['--no-sandbox'])
        pg = br.new_page(viewport={'width': 540, 'height': 960})
        pg.on('pageerror', lambda e: print('ERRO NA PAGINA:', e, file=sys.stderr))
        pg.goto((ROOT / 'index.html').as_uri())
        pg.wait_for_timeout(300)
        pg.evaluate("()=>{window.__ex=document.createElement('canvas');__ex.width=1080;__ex.height=1920;g=__ex.getContext('2d')}")
        b64 = pg.evaluate("""async(SRt)=>{const O=new OfflineAudioContext(1,SRt*T,SRt);ag(O);const d=(await O.startRendering()).getChannelData(0);
          const i16=new Int16Array(d.length);for(let i=0;i<d.length;i++)i16[i]=Math.max(-1,Math.min(1,d[i]))*32767;
          const u=new Uint8Array(i16.buffer);let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s)}""", SR)
        with wave.open(str(wav), 'wb') as w:
            w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(base64.b64decode(b64))
        cmd = ['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', str(FPS), '-c:v', 'png', '-i', '-', '-i', str(wav),
               '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-preset', 'medium', '-crf', str(a.crf), '-profile:v', 'high', '-level', '4.0',
               '-pix_fmt', 'yuv420p', '-r', str(FPS), '-c:a', 'aac', '-b:a', '128k', '-shortest', '-movflags', '+faststart', str(out)]
        ff = subprocess.Popen(cmd, stdin=subprocess.PIPE)
        for i in range(a.frames):
            png = pg.evaluate("(i)=>{draw(i/30);return __ex.toDataURL('image/png')}", i)
            ff.stdin.write(base64.b64decode(png.split(',', 1)[1]))
            if i % 30 == 0: print(f'quadro {i}/{a.frames}', flush=True)
        ff.stdin.close()
        rc = ff.wait()
        br.close()
    wav.unlink(missing_ok=True)
    if rc: sys.exit(f'ffmpeg falhou ({rc})')
    print('MP4 gerado:', out)

if __name__ == '__main__':
    main()
