# SamoriaHomolog

Ambiente de homologação: rascunhos, demos da prospecção e versões para o cliente aprovar. O link enviado ao cliente é o do GitHub Pages (`https://barbosamuel.github.io/SamoriaHomolog/<pasta>/`). Depois de pago e aprovado, o site é promovido para o repositório **SamoriaProd**, que publica no domínio do cliente pelo Cloudflare.

Repositório com os sites de demonstração para o comércio local. Cada site é estático, fica em uma pasta própria e usa apenas caminhos relativos.

| Site | Pasta | Endereço no GitHub Pages |
|---|---|---|
| Tem de Tudo Lago Azul | `tem-de-tudo/` | https://barbosamuel.github.io/SamoriaHomolog/tem-de-tudo/ |
| João e Maria | `joao-e-maria/` | https://barbosamuel.github.io/SamoriaHomolog/joao-e-maria/ |
| João e Maria · versão 2 (carrossel e fotos) | `joao-e-maria-v2/` | https://barbosamuel.github.io/SamoriaHomolog/joao-e-maria-v2/ |
| Malu Store | `malu-store/` | https://barbosamuel.github.io/SamoriaHomolog/malu-store/ |
| Malu Store · versão 2 (carrossel e fotos) | `malu-store-v2/` | https://barbosamuel.github.io/SamoriaHomolog/malu-store-v2/ |
| Aires & Fonseca Inteligência Contábil | `aires-e-fonseca/` | https://barbosamuel.github.io/SamoriaHomolog/aires-e-fonseca/ |
| Aires & Fonseca (institucional) | `aires-e-fonseca-institucional/` | https://barbosamuel.github.io/SamoriaHomolog/aires-e-fonseca-institucional/ |

A raiz (`index.html`) é só um índice com links para os sites.

## Como adicionar um novo site
1. Crie uma pasta com o nome do negócio (ex.: `nome-da-loja/`) contendo `index.html`, `styles.css`, `script.js` e `assets/`.
2. Use somente caminhos relativos (`styles.css`, `assets/foto.webp`), nunca `/styles.css`.
3. Adicione um card no `index.html` da raiz.
4. Faça push na `main`: o workflow `.github/workflows/deploy-pages.yml` publica tudo automaticamente.

## Pendências por site
**Tem de Tudo (v3):** dados da loja em `tem-de-tudo/assets/js/config.js`. Confirmar produtos reais de cada corredor e fotos próprias.

**João e Maria:** WhatsApp (64) 99942-1583 e Instagram @joao_e_maria_kids_3r já são os reais da loja. Os horários de atendimento (seg–sex 8h–18h, sáb 8h–12h) e as descrições dos looks são sugestões: confirmar com a loja. Para trocar o número, procurar `5564999421583` na pasta `joao-e-maria/`. A página `joao-e-maria/natal.html` traz a galeria de Natal; depois das festas, basta remover o link do menu e o aviso do topo.
**Malu Store:** loja de moda e beleza da mesma dona do João e Maria (mesma porta, duas fachadas); os dois sites se ligam. O WhatsApp usa o link da bio do Instagram (`wa.link/2fs8kd`); trocar por `wa.me/55DDDNÚMERO` quando o número for confirmado, para ter mensagem pronta e mostrar o número na tela. Horário aparece como "consulte pelo WhatsApp" até a loja confirmar. Sem fotos por enquanto: as do Instagram são de campanhas das marcas; pedir fotos próprias da loja e da fachada.

**João e Maria · versão 2:** carrossel com títulos letra por letra, categorias com foto (Pexels, crianças e brincadeiras), fotos reais da loja (de `joao-e-maria/assets/`), pagamento e entrega e faixa da família ligada à `malu-store-v2/` (e vice-versa). Tem `noindex`. Pagamento, entrega, embalagem de presente, troca, sacolinha e horário são **fictícios, a confirmar**. Fotos de crianças do Pexels são ilustrativas; as fotos reais de crianças da loja precisam de autorização dos pais.

**Malu Store · versão 2:** opção com carrossel de destaques, categorias com foto, inspirações e pagamento/entrega. Tem `noindex` (é alternativa à versão 1). **Fictícios, a confirmar com a loja:** horário (seg–sex 8h–18h, sáb 8h–13h), Pix/crédito em até 3x/débito/dinheiro, entrega no mesmo dia em Três Ranchos até as 15h, envio pelos Correios, sacolinha condicional e troca em 7 dias. Fotos do Pexels (licença livre, carregadas direto de images.pexels.com); trocar por fotos da loja quando houver. O WhatsApp é configurado em `script.js` (`WA_NUMERO`).

**Aires & Fonseca (institucional):** versão multipágina (início, serviços, sobre, contato, guias da escala 5x2 e da Reforma Tributária, com calculadoras). Os textos de serviços, "Sobre nós" e dos sócios são sugestões/fictícios para apresentação. Os guias refletem a situação em **17/11/2026** (EC 141/2026, liminar do STF de 12/11/2026 ainda sujeita a referendo do Plenário, alíquota da CBS a ser fixada pelo Senado até 15/12/2026): revisar a cada mudança. Divisores 210/200 e o efeito do 2º DSR sobre comissões são entendimentos, ainda sem regulamentação. Mesmo endereço da rua pendente da versão simples.

## Demos da prospecção
Pasta `demo-<nome-do-negocio>/`, com `<meta name="robots" content="noindex">` e o aviso de prévia. **Não** adicionar card no `index.html` da raiz. Apagar a pasta após 30 dias sem resposta.

## SEO e publicação em produção (SamoriaProd)
Cada pasta já traz `404.html`, `robots.txt`, `sitemap.xml`, canonical, Open Graph e dados estruturados (JSON-LD). Aqui tudo aponta para o endereço do GitHub Pages.

Quando o cliente pagar e aprovar, a publicação é feita no repositório **SamoriaProd**, que troca o endereço provisório pelo domínio real e publica pelo Cloudflare (instruções no README de lá):
```
scripts/promover.sh ../SamoriaHomolog <pasta> www.dominio.com.br [--indexar]
```
- **Aires & Fonseca (as duas versões)** ainda têm `noindex`, de propósito (textos fictícios e endereço da rua pendentes). No lançamento, use `--indexar`.
- Depois de publicar, envie o `sitemap.xml` no Google Search Console e crie/atualize o Perfil da Empresa no Google com os mesmos dados do site.
- `tools/trocar-dominio.sh` continua aqui só para testes locais; o caminho oficial é o `promover.sh` do SamoriaProd.

Observações:
- O `404.html` usa caminhos com `/` e só funciona quando o site está na raiz de um domínio (não no GitHub Pages em subpasta).
- O JSON-LD de **Tem de Tudo** e **Aires & Fonseca** não traz horário de funcionamento (não confirmado). Os da Aires & Fonseca também não trazem rua nem CEP. Adicionar quando confirmados.
- O JSON-LD de **João e Maria** não traz CEP nem horário (sugestões a confirmar com a loja).
