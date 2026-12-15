# Site ACABARTE · acabarte.com.br

Site de uma página, leve e sem dependências: HTML, CSS e JavaScript puros.
Desenvolvido pela Atlas Consultoria seguindo o caderno de identidade visual da ACABARTE.

## Estrutura

```
index.html              página única com todas as seções
404.html                página de erro
CNAME                   domínio (acabarte.com.br) para o GitHub Pages
robots.txt, sitemap.xml SEO
favicon.svg, favicon-32.png, apple-touch-icon.png
assets/css/style.css    estilos (cores e fonte do caderno)
assets/js/conteudo.js   CONTEÚDO EDITÁVEL: WhatsApp, obras e depoimentos
assets/js/main.js       comportamento (menu, WhatsApp, portfólio, galeria)
assets/fonts/           Montserrat (500, 600, 700, 800) em woff2
assets/img/             fotos em .webp, logos em .svg e imagem de compartilhamento
```

## Seções

Início · Seu projeto · A nossa resposta · Quem somos · Da fundação ao acabamento ·
Serviços · Pensado antes · O diferencial está no detalhe · Equipe · Uma obra do início ao fim ·
Nossas obras · Depoimentos · Como trabalhamos · Onde atuamos · Contato

## Atualizações mais comuns

**Foto do Sérgio:** substitua `assets/img/sergio-xavier.jpg` por uma foto vertical (proporção 3:4, em .jpg,
cerca de 900 px de largura), com o mesmo nome.

**Nova obra no portfólio:** coloque as fotos em `assets/img/` e copie o bloco-modelo em
`assets/js/conteudo.js`, dentro de `OBRAS`. A primeira foto da lista vira a capa.
Use as iniciais do cliente no nome (ex.: "Projeto A&B"). Quando as fotos forem reais,
deixe `ilustrativa: false`.

**Depoimentos:** preencha `DEPOIMENTOS` em `assets/js/conteudo.js`. A seção
"O que dizem nossos clientes" aparece sozinha quando houver pelo menos um.
Use apenas depoimentos reais, com autorização do cliente.

**WhatsApp:** número e mensagem automática ficam no topo de `assets/js/conteudo.js`.

## Regras de texto (do caderno)

A ACABARTE executa a obra junto com o engenheiro e o arquiteto. Não usar
"executada por", "projetamos" ou "responsável técnico". Não publicar contagem de obras.

## Publicar no GitHub Pages com o domínio acabarte.com.br

1. Crie um repositório (ex.: `acabarte-site`) e envie todos os arquivos desta pasta para a raiz.
2. No GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
   branch `main`, pasta `/ (root)`. Salve.
3. Ainda em **Pages**, em **Custom domain**, confira se aparece `acabarte.com.br` (vem do arquivo CNAME).
4. No **Registro.br**, em **DNS** do domínio acabarte.com.br, crie:
   - 4 registros **A** para `acabarte.com.br` apontando para:
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - 1 registro **CNAME** para `www` apontando para `SEU-USUARIO.github.io`
5. Depois que o DNS propagar (pode levar até 24 horas), marque **Enforce HTTPS** em Pages.
6. Recomendado: verifique o domínio na sua conta do GitHub (**Settings → Pages → Add a domain**),
   que cria um registro TXT de verificação. Isso protege o domínio contra uso indevido.

Alternativa sem GitHub: arraste esta pasta para o Netlify (app.netlify.com/drop)
e depois aponte o domínio pelo painel do Netlify.

## Testar no computador

Abra um terminal nesta pasta e rode `python3 -m http.server 8000`.
Depois acesse http://localhost:8000
