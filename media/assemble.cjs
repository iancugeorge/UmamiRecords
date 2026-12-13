const fs = require('node:fs')
const bytes = Buffer.concat(Array.from({length:6}, (_, i) => fs.readFileSync('media/argint.part'+i)))
if (require('node:crypto').createHash('sha256').update(bytes).digest('hex') !== 'df3dcfaf113c9ce62eff192b0a10ad43032a3d154c444aea4a912c008d8580d7') throw Error('Incomplete video')
fs.writeFileSync('public/puneStop-assets/argint.mp4', bytes)
const hashes = {"master.mp3": "403780c194bff5d12f2136254616e04ae6b73d5a2256aad812ebf3afd81b56d6", "new0.mp3": "774aedf4db642a6160926efbdd00a35f19fbad6d5e6cc3bf0eb30a59f2945bc5", "new1.mp3": "0ae9a0fe951fa0ecd3ca0e6e908291b8e22eec728df18745774fe89c703467a1", "new2.mp3": "d5f2d0ce6bb55b43436e401ea7309edb7c2571581aa2262460b4423a5fb25407", "new3.mp3": "1025341a6b106ab50723a9bccf917a3057119c4d55da9db7a37be732506a398d"}

for (const [file, hash] of Object.entries(hashes)) {
 const audio = fs.readFileSync('public/puneStop-assets/'+file)
 if(require('node:crypto').createHash('sha256').update(audio).digest('hex')!==hash) throw Error('Invalid audio: '+file)
}
