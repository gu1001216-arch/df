# DevSites 48h - Landing Page

Site profissional de vendas para DevSites 48h - Criação de sites em 48 horas.

## 🚀 Como usar no GitHub Pages

### Opção 1: Deploy Automático via GitHub Actions

1. **Crie um repositório no GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git
   git push -u origin main
   ```

2. **Configure o GitHub Pages**
   - Vá em **Settings** > **Pages**
   - Em **Source**, selecione **GitHub Actions**

3. **Crie o arquivo de workflow**
   
   Crie o arquivo `.github/workflows/deploy.yml` com o seguinte conteúdo:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 20
          
      - name: Install pnpm
        uses: pnpm/action-setup@v2
        with:
          version: 8
          
      - name: Install dependencies
        run: pnpm install
        
      - name: Build
        run: pnpm build
        
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

4. **Faça o push do workflow**
   ```bash
   git add .github/workflows/deploy.yml
   git commit -m "Add GitHub Pages deployment workflow"
   git push
   ```

5. **Aguarde o deploy**
   - Acesse a aba **Actions** no GitHub
   - Aguarde a conclusão do workflow
   - Seu site estará disponível em: `https://seu-usuario.github.io/seu-repositorio/`

### Opção 2: Deploy Manual

1. **Build do projeto**
   ```bash
   npm install
   npm run build
   ```

2. **O conteúdo será gerado na pasta `dist/`**

3. **Configure o GitHub Pages**
   - Faça upload dos arquivos da pasta `dist/` para a branch `gh-pages`
   - Ou use uma ferramenta como `gh-pages`:
   ```bash
   npm install -g gh-pages
   gh-pages -d dist
   ```

## 🛠️ Desenvolvimento Local

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Build de produção
npm run build
```

## 📝 Personalizações

Para personalizar o site, edite os componentes em `/src/app/components/`:

- **Hero.tsx** - Seção principal do topo
- **Problems.tsx** - Seção de problemas
- **IdealFor.tsx** - Para quem é ideal
- **Process.tsx** - Como funciona
- **Portfolio.tsx** - Portfólio de trabalhos
- **Guarantee.tsx** - Garantia de satisfação
- **Pricing.tsx** - Preços e pacotes
- **FAQ.tsx** - Perguntas frequentes
- **Footer.tsx** - Rodapé

### Alterar número do WhatsApp

Procure por `554884217984` nos arquivos e substitua pelo seu número.

## 📱 Responsividade

O site é 100% responsivo e funciona perfeitamente em:
- 📱 Celulares
- 📱 Tablets
- 💻 Desktops

## ⚡ Performance

- Build otimizado com Vite
- Imagens otimizadas via Unsplash
- CSS minificado
- Animações CSS puras (sem dependências pesadas)
- Totalmente estático (sem servidor necessário)

## 📦 Tecnologias

- React 18
- TypeScript
- Tailwind CSS v4
- Vite
- Lucide Icons
