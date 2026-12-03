import { describe, expect, it } from 'vitest'
import { renderStandaloneReportHtml } from './standalone'

const fragment = '<h1>Brand fixture</h1><p>Body.</p>'

describe('renderStandaloneReportHtml brand', () => {
  it('keeps the Cyber wordmark and colors when no brand is given', () => {
    const html = renderStandaloneReportHtml(fragment, { title: 'Brand fixture', documentLabel: 'Report' })
    expect(html).toContain('<span class="report-wordmark">CYBER</span>')
    expect(html).toContain('content: "CYBER / REPORT"')
    expect(html).toContain('<footer class="report-end">CYBER <span>·</span> Report</footer>')
    expect(html).toContain('--report-rule: #ff3b3f')
    expect(html).toContain('--report-ink: #090b10')
  })

  it('prints no wordmark and no Cyber colors for an empty brand', () => {
    const html = renderStandaloneReportHtml(fragment, { title: 'Brand fixture', documentLabel: 'Report', brand: {} })
    expect(html).not.toContain('CYBER')
    expect(html).not.toMatch(/#ff3b3f|255, 59, 63/i)
    expect(html).not.toMatch(/#090b10|9, 11, 16/i)
    expect(html).not.toContain('report-wordmark">')
    expect(html).not.toContain('@top-left { content: "')
    expect(html).toContain('<footer class="report-end">Report</footer>')
  })

  it('escapes a custom wordmark in markup and page margins', () => {
    const html = renderStandaloneReportHtml(fragment, { brand: { wordmark: 'A"<b>', ink: '#123456', accent: 'red;}' } })
    expect(html).toContain('<span class="report-wordmark">A&quot;&lt;b&gt;</span>')
    expect(html).toContain('content: "A\\"<b> / REPORT"')
    expect(html).toContain('--report-rule: #123456')
    expect(html).not.toContain('red;}')
  })
})
