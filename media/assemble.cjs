const fs = require('node:fs')
const hashes = {"new0.mp3":"e305b1ddd612384865410dacc9beacf141db867c0c248ebf901fa700d0efc08f","new1.mp3":"4e75d8c6d864d91b4ac8ebb272356eb3327614e570f9282690e989e4494db024","new2.mp3":"d08edd70e3a28e8acdd0e09110f7aaf7fa4f69b0c253a1b0dbe3ae07b081252c","new3.mp3":"b5cd7ee6fc2facdf9f11dce1910b964ba877286d5e751e82d4130110f801907d","master.mp3":"6ae9eefa9c0d15fdacc3873043b973fa8762ec07d641691381fd4afcede0c26d"}

for (const [file, hash] of Object.entries(hashes)) {
 const audio = fs.readFileSync('public/puneStop-assets/'+file)
 if(require('node:crypto').createHash('sha256').update(audio).digest('hex')!==hash) throw Error('Invalid audio: '+file)
}
