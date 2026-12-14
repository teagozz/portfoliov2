# Thiago Jardim · Sites para o comércio local

Portfólio publicado em https://thiagojardim.dev (Vercel)

Site em HTML, CSS e JavaScript puros (sem bibliotecas), hospedado na Vercel.

- `index.html`: o portfólio
- `projetos.html`: todos os projetos, com filtro Comércio/Saúde
- `orcamento.html`: página "Monte o site da sua loja", que manda o pedido de orçamento pelo WhatsApp ou por e-mail
- `css/style.css`: visual das duas páginas
- `javascript/config.js`: WhatsApp e e-mail de contato
- `javascript/script.js`: menu e animações do portfólio
- `javascript/orcamento.js`: monta a mensagem do orçamento
- `img/projetos/`: capturas de tela dos sites das lojas

## Contato pelo WhatsApp

Em `javascript/config.js`, preencha `whatsapp` com o número (DDI + DDD, só números).
Enquanto estiver vazio, o botão "Enviar pelo WhatsApp" não aparece no orçamento.

## Ver localmente

```bash
python3 -m http.server 8000
```

Depois abra http://localhost:8000
