import fs from 'node:fs'
import path from 'node:path'
import { Feed } from 'feed'
import postsData from './posts.data.mjs'
import { resolveSiteData } from 'vitepress'
const url = `https://www.hoshii.zone`

genFeed()

async function genFeed() {
  const siteData = await resolveSiteData('.')
  const posts = await postsData.load(true)
  const cwd = process.cwd()
  const feed = new Feed({
    title: siteData.title,
    description: siteData.description,
    id: url,
    link: url,
    language: siteData.lang,
    image: `${url}/images/avatar.webp`,
    favicon: `${url}/favicon.png`,
    copyright: siteData.themeConfig.name || '-',
  })

  posts.forEach((post) => {
    const filePath = post.sourcePath.replace(/\.md$/, '.html')
    const file = path.resolve(cwd, `.vitepress/dist/${filePath}`)
    const rendered = fs.readFileSync(file, 'utf-8')
    const content = rendered.match(
      /<main>([\s\S]*)<\/main>/
    )
    if (!content) return

    const link = new URL(post.href, url).href
    feed.addItem({
      title: post.title,
      id: link,
      link,
      description: post.excerpt,
      content: content[1],
      author: [
        {
          name: post.data.author,
          link: post.data.twitter
            ? `https://twitter.com/${post.data.twitter}`
            : undefined
        }
      ],
      date: post.data.date
    })
  })

  fs.writeFileSync(path.resolve(cwd, '.vitepress/dist/feed.rss'), feed.rss2())
}
