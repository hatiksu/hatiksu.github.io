import { existsSync, mkdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import type { PortfolioProject } from '../src/lib/projects.ts'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const OUT = join(ROOT, 'public', 'og')
const NAME = 'Hatiksu'

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!)
const dataUrl = (file: string) => (existsSync(file) ? `data:image/jpeg;base64,${readFileSync(file).toString('base64')}` : '')

function page(body: string) {
  return `<!doctype html><html><head><meta charset="utf-8">
<style>
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;overflow:hidden;background:#f6f4ed;color:#24251f;font:24px system-ui,sans-serif}
.wrap{position:relative;height:100%;display:flex;flex-direction:column;justify-content:flex-end;padding:66px 72px}
.logo{position:absolute;top:46px;left:72px;font-weight:700}.logo span,.eyebrow{color:#a74625}
.eyebrow{font:20px monospace;margin-bottom:18px}
h1{font:italic 74px/1.06 Georgia,serif;letter-spacing:-.045em;margin:0 0 20px}
p{max-width:720px;color:#505348;line-height:1.4}
.shot,.phone{position:absolute;overflow:hidden;right:-35px;top:115px;width:500px}
.phone{width:145px;right:45px;top:270px;border:5px solid #34352d;border-radius:20px}
.shot img,.phone img{display:block;width:100%}
.narrow h1,.narrow p{max-width:625px}
</style></head><body><div class="grid"></div>${body}</body></html>`
}

async function main() {
  const { projects } = JSON.parse(readFileSync(join(ROOT, 'src', 'data', 'projects.generated.json'), 'utf8')) as { projects: PortfolioProject[] }
  const { chromium } = await import('@playwright/test')
  const browser = await chromium.launch()
  const ctx = await browser.newContext({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })
  const p = await ctx.newPage()
  mkdirSync(OUT, { recursive: true })

  const render = async (file: string, html: string) => {
    await p.setContent(html, { waitUntil: 'networkidle' })
    await p.evaluate(() => document.fonts.ready)
    await p.screenshot({ path: join(OUT, file), type: 'jpeg', quality: 88 })
    console.log(`  🖼  og/${file}`)
  }

  await render(
    'site.jpg',
    page(`<div class="wrap">
      <div class="logo">${NAME}<span>.</span></div>
      <div class="eyebrow">Портфолио разработчика</div>
      <h1>Привет, я <span class="grad">${NAME}</span></h1>
      <p>Биндер для Majestic RP, расписание колледжа в Telegram и браузерные игры.</p>
    </div>`),
  )

  for (const project of projects) {
    const desktop = dataUrl(join(ROOT, 'public', 'shots', `${project.slug}-desktop.jpg`))
    const mobile = dataUrl(join(ROOT, 'public', 'shots', `${project.slug}-mobile.jpg`))
    await render(
      `${project.slug}.jpg`,
      page(`${desktop ? `<div class="shot"><img src="${desktop}"></div>` : ''}${mobile ? `<div class="phone"><img src="${mobile}"></div>` : ''}
      <div class="wrap ${desktop ? 'narrow' : ''}">
        <div class="logo">${NAME}<span>.</span></div>
        <div class="eyebrow">${esc(project.tags.slice(0, 3).join(' · '))}</div>
        <h1>${esc(project.title)}</h1>
        <p>${esc(project.text.length > 120 ? project.text.slice(0, 120).replace(/\s+\S*$/, '') + '…' : project.text)}</p>
      </div>`),
    )
  }
  await browser.close()
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
