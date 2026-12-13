import { withPayload } from '@payloadcms/next/withPayload'

const contractAssets = ['./src/contracts/registry.json','./src/contracts/libraries/**/*','./src/contracts/exports/**/*']
export default withPayload({ agentRules: false, async headers() {
  return [{ source: '/redaktion/:path*', headers: [
    { key: 'Cache-Control', value: 'private, no-store' },
    { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
    { key: 'Referrer-Policy', value: 'no-referrer' },
  ] }]
}, outputFileTracingIncludes: {
  '/redaktion/vorschau/*': contractAssets,
  '/redaktion/vorschau/*/dateien/**/*': contractAssets,
  '/mcp': [...contractAssets, './.agents/skills/arve-*-handbook/**/*.md', './public/mcp-apps/color-review.html'],
  '/systems/*/components/*': contractAssets,
  '/systems/*/components/*/files': contractAssets,
  '/systems/*/components/*/assets/*': contractAssets,
} })
