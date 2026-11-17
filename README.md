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

**João e Maria:** WhatsApp (64) 99942-1583 e Instagram @joao_e_maria_kids_3r já são os reais da loja. Os horários de atendimento (seg–sex 8h–18h, sáb 8h–12h) e as descrições dos looks são sugestões: confirmar com a loja. Para trocar o número, procurar `5564999421583` na pasta `joao-e-maria/`. A página `joao-e-maria/natal.html` traz a galeria de Natal; depois das festas, basta remover o link do menu e o aviso do topo.