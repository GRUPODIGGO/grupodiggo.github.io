# Grupo Diggo (site institucional) — regras e contexto para o Claude Code

Este arquivo é carregado automaticamente em toda sessão neste repositório.

## Identidade do projeto

- Nome: **Grupo Diggo** — página institucional "hub" que reúne todos os braços do grupo num único ecossistema.
- Domínio: **grupodiggo.com.br** (comprado no registro.br pelo Diogo).
- Repositório: https://github.com/GRUPODIGGO/grupodiggo.github.io (conta GRUPODIGGO, mesma usada nos repos zenforge e testaapp). Esse nome de repo é o "site raiz" da conta — reservado especificamente pra isso, conforme anotado no CLAUDE.md do [[zenforge]].
- Hospedagem: **GitHub Pages** (gratuito), mesmo padrão do repo zenforge.
- Fundador exibido na página: Diogo B. Lima (mesma pessoa por trás de todos os braços).

## Stack e estrutura

- Site estático de uma página só: `index.html` (HTML + CSS inline + JS vanilla, sem build step, sem framework) — mesmo padrão do zenforge.
- `CNAME` na raiz do repo com o valor `grupodiggo.com.br`.
- Imagens/vídeo ficam em `assets/logo`, `assets/photo`, `assets/video` (arquivos separados, não base64 — diferente do zenforge antigo).
- Assets vieram de `C:\TESTAAPP\IMAGENS\` (fotos/logos gerados por IA que o Diogo já tinha) e de `C:\TESTAAPP\ZENFORGE-SITE\assets\logo\zenforge-lockup.png` (logo oficial já recortada).

## Como publicar mudanças

1. Editar `index.html` direto (é o único arquivo de conteúdo).
2. `git add -A && git commit -m "..." && git push origin main`
3. GitHub Pages rebuilda sozinho, geralmente em 1-2 minutos.
4. Pra confirmar: `curl http://grupodiggo.com.br` (HTTPS pode demorar a propagar — ver nota abaixo).

Identidade git usada nos commits: `Diogo B. Lima` / `skatista.mano.diggo@gmail.com`.

## DNS e domínio

- Domínio registrado no **registro.br** — fora do meu alcance (não tenho e nunca devo pedir a senha do painel).
- Registro necessário: apontar `grupodiggo.com.br` (raiz) para o GitHub Pages via os 4 IPs de apex da GitHub (`185.199.108.153`, `.109.153`, `.110.153`, `.111.153`, registros tipo A) ou seguir a documentação de "GitHub Pages custom domain" mais recente — confirmar valores exatos com o Diogo/documentação do GitHub antes de instruir, pois podem mudar.
- **HTTPS não é imediato.** O certificado é emitido pelo GitHub depois que o DNS propaga — pode levar minutos a horas.
- Subdomínio `zenforge.grupodiggo.com.br`: precisa de um registro CNAME em registro.br apontando `zenforge` → `grupodiggo.github.io` (mesmo destino de sempre pra contas GRUPODIGGO com domínio customizado).

## Migração do subdomínio da ZenForge

- Decisão do Diogo (10/08/2026): a ZenForge deixa de usar `zenforge.testaapp.live` e passa a usar **`zenforge.grupodiggo.com.br`**.
- Isso exige 2 mudanças, feitas juntas:
  1. Neste repo (grupodiggo): nenhuma ação adicional — o hub já linka para `zenforge.grupodiggo.com.br` em todos os lugares.
  2. No repo `zenforge` (`C:\TESTAAPP\ZENFORGE-SITE`): trocar o arquivo `CNAME` de `zenforge.testaapp.live` para `zenforge.grupodiggo.com.br`, commitar e dar push. Ver CLAUDE.md daquele repo.
- O TestaApp **não muda** — continua em `testaapp.live`, domínio próprio, fora do grupodiggo.com.br.

## Contato / WhatsApp

- Todos os CTAs ("Solicitar uma Demonstração", "Fale com a gente", ícone flutuante) apontam pra `https://wa.me/5573988398108` — mesmo número usado no site da ZenForge. Se o grupo quiser um número de contato institucional diferente do da ZenForge, buscar por `5573988398108` no `index.html` (aparece em ~5 lugares) e trocar.

## Marcas do Grupo Diggo referenciadas na página

- **ZenForge** → https://zenforge.grupodiggo.com.br (braço de criação de sites/apps)
- **TestaApp** → https://testaapp.live (braço de validação/testes)
- Terceiro pilar do funil (lançamento/marketing) é atribuído ao próprio Grupo Diggo, sem marca separada — o texto do Diogo menciona "lançamento completo e marketing" mas não cita um braço específico pra isso. Confirmar com ele se isso deve virar uma marca própria (ex: a antiga BuildSpeed A.I., mencionada no CLAUDE.md da zenforge, ou algo novo) antes de criar uma seção dedicada.

## Sistema de design (pra manter consistência com o zenforge)

- Reaproveita a paleta do zenforge: `--plum` (#1E1420, seções escuras/hero), `--stone` (#F3ECE4, seções claras), `--cream` (#FBF3EA, texto claro), `--ember` (#E15A2A, CTA/destaque), `--gold` (#E8A93D, acentos).
- Acrescenta um gradiente próprio do Grupo Diggo (azul `#2F6FED` → roxo `#8A3FFC` → rosa `#D6409F`), tirado da logo oficial, usado em títulos de destaque e na seção final de CTA — serve pra diferenciar visualmente o "hub" das páginas de cada marca sem quebrar a família visual.
- Tipografia: display em Arial Black/900 (mesma lógica "forjada" do zenforge), corpo em system-ui.
- Referência de estilo pedida pelo Diogo: layout de `ebookporai.com.br/sites` (hero + vídeo + blocos de benefício + CTA final) — usado só como referência estrutural, nenhum texto foi copiado de lá.

## Regras de trabalho

- Site institucional simples — sem backend, sem formulário com banco de dados (GitHub Pages é só estático). Lead gen é 100% via WhatsApp por enquanto.
- **Sempre confirmar mudanças de conteúdo/preço/contato antes de aplicar**, só corrigir bug óbvio direto — mesma regra do zenforge.
- Não expandir escopo (blog, área de login, dashboard) sem pedir.
- Os textos de marketing usados na seção "jornada" (citação "o mercado tradicional leva meses...", parágrafos da ZenForge/TestaApp, fechamento) foram fornecidos literalmente pelo Diogo em 10/08/2026 — não reescrever sem confirmar com ele.
