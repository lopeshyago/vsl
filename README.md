# Landing Fusion (VSL + WhatsApp X1)

Landing page estática, moderna e responsiva, com CTA único para WhatsApp. Inclui `Dockerfile` e configuração Nginx para deploy via EasyPanel.

## Ajustes necessários

- Substitua o número do WhatsApp:
  - Em `index.html` (anchor do CTA): procure por `SEU_NUMERO_AQUI` e troque por DDI+DDD+número, por exemplo: `5599999999999`.
  - Em `script.js`, altere `defaultNumber` para o mesmo número.
- Quando a VSL estiver pronta:
  - Troque o placeholder em `index.html` na seção `#vsl` por um `<video>` com seu arquivo ou um `<iframe>` do YouTube/Vimeo.
- Garanta que `fusionlogo.png` e `fusionico.ico` estejam na raiz (já referenciados pelo site).

## Rodar localmente (opcional)

Com Docker instalado:

```bash
docker build -t fusion-landing .
docker run --rm -p 8080:80 fusion-landing
# Acesse http://localhost:8080
```

## Deploy com EasyPanel

Você tem duas opções simples:

1) App Docker (recomendado):
   - No EasyPanel, crie um novo App → Dockerfile.
   - Conecte ao seu repositório Git (ou envie os arquivos).
   - Porta interna: `80`.
   - Variáveis de ambiente: não é necessário.
   - Deploy. O Nginx serve o conteúdo estático.

2) App estático (se disponível na sua instalação):
   - Suba os arquivos estáticos (`index.html`, `styles.css`, `script.js`, ícones) no app.
   - Aponte o domínio para o app.

## Estrutura

- `index.html` — Página principal
- `styles.css` — Estilos responsivos
- `script.js` — Utilidades (ano no footer e construção do link WhatsApp)
- `Dockerfile` — Imagem Nginx para servir estático
- `nginx.conf` — Configuração com gzip e cache leve
- `.dockerignore` — Ignora arquivos não necessários no build

