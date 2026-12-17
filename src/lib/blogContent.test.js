import { describe, expect, it } from 'vitest'
import { alternateLanguages, collectBlogPosts } from './blogContent.js'

const markdown = ({ title = 'Title', description = 'Description', date = '2026-12-01', flags = '', body = 'Content' } = {}) =>
  `---\ntitle: ${title}\ndescription: ${description}\ndate: ${date}\n${flags}\n---\n${body}`

describe('blog publication', () => {
  it('intersects complete translations and the explicit languages', () => {
    const [post] = collectBlogPosts({
      'article.md': markdown({ flags: 'languages: en, zh-CN, zh-CN, ja, ko, xx' }),
      'zh-CN/article.md': markdown(),
      'zh-TW/article.md': markdown(),
      'ja/article.md': markdown({ body: ' ' }),
    })
    expect(post.availableLanguages).toEqual(['en', 'zh-CN'])
  })

  it('publishes a standalone localization without synthesizing English or a directory route', () => {
    const [post, ...rest] = collectBlogPosts({
      'ja/article.md': markdown({ flags: 'languages: en, ja' }),
      'ja/index.md': markdown({ title: '' }),
      'ja/no-description.md': markdown({ description: '' }),
      'zh-CN/no-date.md': markdown({ date: '' }),
      'en/subdir/extra.md': markdown(),
      'xx/other.md': markdown(),
    })
    expect(rest).toEqual([])
    expect(post.slug).toBe('article')
    expect(post.availableLanguages).toEqual(['ja'])
    expect(alternateLanguages(post.availableLanguages)).toEqual([['ja', 'ja'], ['x-default', 'ja']])
  })

  it('uses the root English file when both English layouts exist', () => {
    const [post] = collectBlogPosts({
      'en/article.md': markdown({ title: 'Localized folder' }),
      'article.md': markdown({ title: 'Root file' }),
    })
    expect(post.translations.get('en').title).toBe('Root file')
  })
})
