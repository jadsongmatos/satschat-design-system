# Plano de Manutenção do Design Sync — Frontend

> Números escritos em português por `n2words` conforme convenção do projeto.

---

## Resumo

O design-sync está sincronizado e saudável: oito de oito componentes (Button, Combobox, Dialog, Input, Label, RadioGroup, Slider, Textarea) no bundle, 8/8 previews render cleanly. Não há mudanças pendentes. Este plano descreve o que preservar, o que automatizar e como evitar regressão em futuras alterações no frontend.

**Conquista recente (2026-07-06):** Onda de telas refeitas com visual 100% DS puro (zero gradientes neon, `bg-[#…]`, glass cards, `backdrop-blur-*`): `routes/index.tsx`, `routes/login.tsx`, `components/VlsUnlockPanel.tsx`, `components/ChatInterface.tsx`, `components/profile-panel.tsx`, `components/chat-settings-panel.tsx`, `components/bot-manager.tsx`, `components/image-uploader.tsx`, `components/Footer.tsx`, `components/Header.tsx`. Sintaxe JSX quebrada (stray `<button>` em profile-panel) corrigida. DS estendido de 6 para 8 componentes: Input ganhou variantes (`text`/`email`/`password`/`number`/`url`), `disabled`, `readOnly`, `showToggle`, `min`/`max`; novos `Label`, `Textarea` adicionados. Build exit 0, `npm test` 339/339, `package-validate.mjs` 8/8 previews cleanly, `ds-bundle` 8/8 componentes.

---

## Itens de Ação

### Um — Preservar o campo `types` no `package.json`

O campo `"types": "src/components/storybook/index.ts"` em `messenger/package.json` é o único fio que sustenta a descoberta dos oito componentes pelo sync. Se removido, o próximo sync acha zero componentes silenciosamente.

**Regra:** nunca remover. Não é "lixo" — é o entry point que o `design-sync build` usa para resolver os exports via `ts-morph`.

**Risco:** formatters automáticos de `package.json` ou alguém que ache o campo inútil por não ser um pacote publicado.

### Dois — Manter o fork do `.storybook/vite.config.ts`

O Storybook tem seu próprio `vite.config.ts` em `messenger/.storybook/vite.config.ts`. Ele **não hereda** do config principal da app porque o plugin `tanstack-start` quebra o build multi-entry do Storybook.

**Regra:** manter apenas os plugins `react()` + `tailwindcss()`. Nunca adicionar `tanstackStart()` ou plugins do router.

**Risco:** upgrade do TanStack Start pode exigir ajuste manual. Testado na migração `v1.167 → v1.168` e passou sem alterações.

### Três — Versionar `.design-sync/` ou documentar procedimento de cópia

A raiz `web3chat/` **não** é repositório git. O diretório `.design-sync/` (config, conventions, NOTES, sb-reference) vive fora de versionamento.

**Opção recomendada:** versionar a raiz `web3chat/` como repositório separado (não conflita com o `.git` de `messenger/`).

**Fallback:** documentar no `AGENTS.md` ou `README.md` que todo clone fresco precisa copiar manualmente `web3chat/.design-sync/`.

### Quatro — Separar commits do `.storybook/`

Arquivos `.storybook/main.ts` e `.storybook/vite.config.ts` estão sujos no git de `messenger/` junto com trabalho VLS/NWA em andamento.

**Regra:** commitar mudanças de sync em commits isolados. Prefixo sugerido: `chore(design-sync): ...`.

**Risco:** misturar sync com features ativas dificulta `git bisect` e revisão.

### Cinco — Validar pós-upgrade

Após upgrades de TanStack Start, React, Tailwind ou qualquer dependência do bundle:

```bash
cd messenger
npm run build-storybook
```

Se falhar, o `.storybook/vite.config.ts` precisa de ajuste manual.

**Script sugerido:** adicionar ao `package.json` um script `"test:storybook": "npm run build-storybook"` que rode em CI.

### Seis — Rodar `design-sync verify` a cada PR que toque `storybook/`

Sempre que um PR modificar algum dos oito componentes (`button.tsx`, `combobox.tsx`, `dialog.tsx`, `input.tsx`, `label.tsx`, `radio-group.tsx`, `slider.tsx`, `textarea.tsx`) ou suas stories:

```bash
design-sync build && design-sync verify
```

Isso garante zero regressão visual entre o bundle remoto e o código local.

### Sete — Ignorar warnings conhecidos

| Warning | Motivo | Ação |
|---------|--------|------|
| `[TOKENS_MISSING]` cinco CSS vars | Vars de `ThemeToggle`/`about.tsx` — fora do DS | Ignorar |
| `[FONT_REMOTE]` Space Grotesk/JetBrains Mono | `@import` em `styles.css` — não usados pelos cinco componentes | Ignorar |
| `[RENDER_SKIPPED]` | Re-sync âncora sem render sample | Rodar `verify --render-sample 1` se quiser validação visual |

### Oito — Automatizar o campo `types` (opcional)

Para evitar remoção acidental do campo `types` no `package.json`, criar script de verificação:

**Opção A:** script `postinstall` ou `prepare` que valide a presença do campo.

**Opção B:** validação em CI que rode `design-sync build` e verifique `8/8` componentes encontrados.

### Nove — Separar CSS do harness do Storybook

O preview card do `design-sync` renderiza com fundo branco (`body { background: #fff }` do harness `emit.mjs`), enquanto o Storybook mostra sobre o gradiente escuro do `body` global do app.

**Regra:** não "corrigir" — é framing esperado do scaffold. O fato de os dois lados baterem em cor, raio, padding, fonte e opacidade do disabled em todas as histórias confirma que o componente está correto.

---

## Checklist por Frequência

| Frequência | Ação |
|------------|------|
| **Cada PR que toque `storybook/`** | Rodar `design-sync build && design-sync verify` |
| **Cada upgrade TanStack/React/Tailwind** | Rodar `npm run build-storybook` |
| **Antes de commit no `messenger/`** | Separar `.storybook/` em commit próprio |
| **Onboarding** | Copiar `.design-sync/` ou versionar raiz |

---

## Riscos de Regressão (Ordem de Severidade)

1. Campo `types` removido → sync acha zero componentes
2. Fork do `vite.config.ts` desatualizado → build-storybook quebra
3. Config perdida fora de git → clone fresco sem sync
4. Mudanças de sync misturadas com features → `git bisect` poluído

---

## Histórico

- **2026-07-06:** Onda de 10 telas/componentes refeitos com DS puro: `routes/index.tsx`, `routes/login.tsx`, `VlsUnlockPanel`, `ChatInterface`, `profile-panel`, `chat-settings-panel`, `bot-manager`, `image-uploader`, `Footer`, `Header`. DS estendido para 8 componentes (Label, Textarea, Input variants). Sintaxe JSX quebrada corrigida. 339/339 tests, build exit 0, 8/8 ds-bundle. Taskbar (XP retro) mantido como design feature intencional.
- **2026-07-05:** Migração da UI para o DS consolidada. `ui/` apagada (doze arquivos). DS passou de 5 para 6 componentes com a adição do Combobox. Validação: 303 testes passam, `npm run build` limpo, `build-storybook` limpo, `package-validate.mjs` reporta 6/6 previews render cleanly. Phase anterior: hooks VLS/NWA + páginas de perfil/login/authenticator migradas.
- **2026-07-03:** Plano criado a partir da análise do NOTES.md. Sync saudável (5/5 match, upload.any: false).
