
import json
from pathlib import Path

from gtts import gTTS
from PIL import Image, ImageDraw, ImageFont, ImageOps
from moviepy.editor import (
    ImageClip,
    AudioFileClip,
    concatenate_videoclips,
)

from gerar_imagens import gerar_imagem

BASE_DIR = Path(__file__).resolve().parent
OUTPUT_DIR = BASE_DIR / "saida"
AUDIO_DIR = OUTPUT_DIR / "audio"
SLIDES_DIR = OUTPUT_DIR / "slides"
IMAGES_DIR = OUTPUT_DIR / "imagens"

WIDTH = 1080
HEIGHT = 1920
FPS = 24


def carregar_fonte(tamanho):
    caminhos = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    ]

    for caminho in caminhos:
        if Path(caminho).exists():
            return ImageFont.truetype(caminho, tamanho)

    return ImageFont.load_default()


def criar_slide(texto, imagem_path, destino):
    imagem = Image.open(imagem_path).convert("RGB")

    imagem = ImageOps.fit(
        imagem,
        (WIDTH, HEIGHT),
        method=Image.Resampling.LANCZOS
    )

    desenho = ImageDraw.Draw(imagem, "RGBA")

    desenho.rectangle(
        (0, 1450, WIDTH, HEIGHT),
        fill=(0, 0, 0, 125)
    )

    fonte = carregar_fonte(58)

    palavras = texto.split()
    linhas = []
    linha = ""

    for palavra in palavras:
        teste = f"{linha} {palavra}".strip()

        if desenho.textbbox(
            (0, 0), teste, font=fonte
        )[2] < 950:
            linha = teste
        else:
            linhas.append(linha)
            linha = palavra

    if linha:
        linhas.append(linha)

    y = 1510

    for linha in linhas[:5]:
        largura = desenho.textbbox(
            (0, 0), linha, font=fonte
        )[2]

        x = (WIDTH - largura) // 2

        desenho.text(
            (x, y),
            linha,
            font=fonte,
            fill=(255, 255, 255, 255),
            stroke_width=2,
            stroke_fill=(0, 0, 0, 255)
        )

        y += 78

    imagem.save(destino)


def gerar_video():
    roteiro_path = BASE_DIR / "roteiro.json"

    if not roteiro_path.exists():
        raise FileNotFoundError(
            "Arquivo roteiro.json não encontrado."
        )

    with open(roteiro_path, "r", encoding="utf-8") as arquivo:
        roteiro = json.load(arquivo)

    cenas = roteiro.get("cenas", [])

    if not cenas:
        raise ValueError("O roteiro não possui cenas.")

    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    SLIDES_DIR.mkdir(parents=True, exist_ok=True)
    IMAGES_DIR.mkdir(parents=True, exist_ok=True)

    clips = []
    audios = []

    try:
        for indice, cena in enumerate(cenas):
            texto = cena.get("texto", "").strip()

            if not texto:
                continue

            print(f"Gerando cena {indice + 1}...")

            audio_path = AUDIO_DIR / f"audio_{indice}.mp3"
            imagem_path = IMAGES_DIR / f"imagem_{indice}.png"
            slide_path = SLIDES_DIR / f"slide_{indice}.png"

            prompt = cena.get("prompt") or (
                "Crie uma ilustração cinematográfica detalhada "
                "para um vídeo curto, baseada nesta descrição: "
                + texto
                + ". Composição vertical 9:16, visual envolvente, "
                "sem palavras, sem letras e sem marcas d'água."
            )

            gerar_imagem(prompt, str(imagem_path))

            voz = gTTS(text=texto, lang="pt")
            voz.save(str(audio_path))

            audio = AudioFileClip(str(audio_path))
            audios.append(audio)

            criar_slide(texto, imagem_path, slide_path)

            duracao = max(
                audio.duration + 0.5,
                float(cena.get("duracao", 0))
            )

            clip = (
                ImageClip(str(slide_path))
                .set_duration(duracao)
                .set_audio(audio)
            )

            clips.append(clip)

        if not clips:
            raise ValueError("Nenhuma cena válida encontrada.")

        print("Montando vídeo...")

        video = concatenate_videoclips(
            clips,
            method="compose"
        )

        destino = OUTPUT_DIR / "video_final.mp4"

        video.write_videofile(
            str(destino),
            fps=FPS,
            codec="libx264",
            audio_codec="aac",
            preset="medium"
        )

        video.close()

        print(f"Vídeo criado: {destino}")

    finally:
        for clip in clips:
            clip.close()

        for audio in audios:
            audio.close()


if __name__ == "__main__":
    gerar_video()
