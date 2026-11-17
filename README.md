# MVP Meu Negócio

Repositório com os sites de demonstração para o comércio local. Cada site é estático, fica em uma pasta própria e usa apenas caminhos relativos.

| Site | Pasta | Endereço no GitHub Pages |
|---|---|---|
| Tem de Tudo Lago Azul | `tem-de-tudo/` | https://barbosamuel.github.io/MVP-MeuNegocio/tem-de-tudo/ |
| João e Maria | `joao-e-maria/` | https://barbosamuel.github.io/MVP-MeuNegocio/joao-e-maria/ |
| Aires & Fonseca Inteligência Contábil | `aires-e-fonseca/` | https://barbosamuel.github.io/MVP-MeuNegocio/aires-e-fonseca/ |

A raiz (`index.html`) é só um índice com links para os sites.

## Como adicionar um novo site
1. Crie uma pasta com o nome do negócio (ex.: `nome-da-loja/`) contendo `index.html`, `styles.css`, `script.js` e `assets/`.
2. Use somente caminhos relativos (`styles.css`, `assets/foto.webp`), nunca `/styles.css`.
3. Adicione um card no `index.html` da raiz.
4. Faça push na `main`: o workflow `.github/workflows/deploy-pages.yml` publica tudo automaticamente.

## Pendências por site
**Tem de Tudo (v3):** dados da loja em `tem-de-tudo/assets/js/config.js`. Confirmar produtos reais de cada corredor e fotos próprias.

**João e Maria:** o WhatsApp `(64) 99999-0000` é **fictício**, e os horários de atendimento e as categorias são sugestões. Substituir pelos dados reais antes de divulgar. Para trocar o número, procurar `5564999990000` na pasta `joao-e-maria/`.

**Aires & Fonseca:** o endereço da rua ainda não consta no site (só "Catalão – GO" e o link do Google Maps). Incluir quando confirmado, na seção Contato de `aires-e-fonseca/index.html`. Logo em baixa resolução (`assets/logo.png`); trocar por arquivo original se houver. Textos dos serviços são sugestões para revisão do cliente.

**Aires & Fonseca, página Sobre nós (`sobre.html`):** a história (trajetória, apresentação dos sócios) é **texto fictício de apresentação**; só 2015, os nomes e a condição de sócios foram informados. Substituir pela história real antes de divulgar. Fotos em `assets/lorena.jpg` e `assets/juliano.jpg`.
