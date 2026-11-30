import os
import json
import base64
import urllib.request
import urllib.error
from pathlib import Path

# ID da conta Cloudflare (não é o token secreto)
ACCOUNT_ID = "73e5695bf0eb4dfe259646e361627bee"

# Modelo de geração de imagens
MODEL = "@cf/black-forest-labs/flux-1-schnell"


def gerar_imagem(prompt, caminho_saida):
    """
    Gera uma imagem usando Cloudflare Workers AI
    e salva o resultado em formato PNG.
    """

    token = os.getenv("CLOUDFLARE_API_TOKEN")

    if not token:
        raise RuntimeError(
            "A variável CLOUDFLARE_API_TOKEN não foi configurada."
        )

    url = (
        "https://api.cloudflare.com/client/v4/accounts/"
        f"{ACCOUNT_ID}/ai/run/{MODEL}"
    )

    dados = json.dumps({
        "prompt": prompt
    }).encode("utf-8")

    requisicao = urllib.request.Request(
        url,
        data=dados,
        headers={
            "Authorization": f"Bearer {token}",
            "Content-Type": "application/json"
        },
        method="POST"
    )

    try:
        with urllib.request.urlopen(
            requisicao, timeout=180
        ) as resposta:
            resultado = json.loads(
                resposta.read().decode("utf-8")
            )

    except urllib.error.HTTPError as erro:
        detalhes = erro.read().decode(
            "utf-8", errors="replace"
        )
        raise RuntimeError(
            f"Erro Cloudflare {erro.code}: {detalhes}"
        )

    except urllib.error.URLError as erro:
        raise RuntimeError(
            f"Falha de conexão: {erro.reason}"
        )

    imagem_base64 = resultado.get(
        "result", {}
    ).get("image")

    if not imagem_base64:
        raise RuntimeError(
            "A Cloudflare não retornou uma imagem."
        )

    imagem_bytes = base64.b64decode(
        imagem_base64
    )

    destino = Path(caminho_saida)
    destino.parent.mkdir(
        parents=True, exist_ok=True
    )

    destino.write_bytes(imagem_bytes)

    print(f"Imagem salva em: {destino}")

    return str(destino)


if __name__ == "__main__":
    prompt = (
        "Ilustração cartoon 2D, personagem original "
        "com olhos expressivos, contornos escuros, "
        "cores suaves, cenário de mistério, "
        "composição cinematográfica, sem texto."
    )

    gerar_imagem(
        prompt,
        "saida/imagens/teste.png"
    )

