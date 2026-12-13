const fs = require('node:fs')
const bytes = Buffer.concat(Array.from({length:6}, (_, i) => fs.readFileSync('media/argint.part'+i)))
if (require('node:crypto').createHash('sha256').update(bytes).digest('hex') !== 'df3dcfaf113c9ce62eff192b0a10ad43032a3d154c444aea4a912c008d8580d7') throw Error('Incomplete video')
fs.writeFileSync('public/puneStop-assets/argint.mp4', bytes)
