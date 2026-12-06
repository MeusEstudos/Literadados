/**
 * Gera os ícones do PWA, o favicon em PNG e as imagens de compartilhamento (thumbnail)
 * a partir dos modelos HTML desta pasta, usando o Chromium do Playwright.
 *
 * Uso (na raiz do projeto):
 *   npm i -D playwright && npx playwright install chromium   # apenas na primeira vez
 *   node scripts/imagens/gerar.mjs
 *
 * Saídas em public/:
 *   og-image.png (1200×630)  usada no README e como screenshot do manifesto
 *   og-image.jpg (1200×630)  usada nas tags og:image/twitter:image (leve, abaixo de 300 KB, para o WhatsApp)
 *   pwa-512.png, pwa-192.png, pwa-maskable-512.png, apple-touch-icon.png, favicon-32.png
 *
 * O favicon.ico (16 + 32 px) é montado à parte, por exemplo com Pillow:
 *   python3 -c "from PIL import Image; Image.open('public/favicon-32.png').save('public/favicon.ico', sizes=[(16,16),(32,32)])"
 */
import { chromium } from 'playwright'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'

const aqui = path.dirname(fileURLToPath(import.meta.url))
const publico = path.resolve(aqui, '../../public')

const navegador = await chromium.launch()

async function capturar(modelo, largura, altura, destino, opcoes = {}) {
  const pagina = await navegador.newPage({ viewport: { width: largura, height: altura }, deviceScaleFactor: 1 })
  await pagina.goto(pathToFileURL(path.join(aqui, modelo)).href)
  await pagina.evaluate(() => document.fonts.ready)
  await pagina.waitForTimeout(400)
  await pagina.screenshot({ path: path.join(publico, destino), ...opcoes })
  await pagina.close()
  console.log('gerado:', destino)
}

// Thumbnail de compartilhamento
await capturar('og.html', 1200, 630, 'og-image.png')
await capturar('og.html', 1200, 630, 'og-image.jpg', { type: 'jpeg', quality: 82 })

// Ícone mascarável (fundo cheio, área segura central)
await capturar('mask.html', 512, 512, 'pwa-maskable-512.png')

// Ícones com fundo transparente
for (const [tamanho, arquivo] of [
  [512, 'pwa-512.png'],
  [192, 'pwa-192.png'],
  [180, 'apple-touch-icon.png'],
  [32, 'favicon-32.png'],
]) {
  await capturar('icon.html', tamanho, tamanho, arquivo, { omitBackground: true })
}

await navegador.close()
