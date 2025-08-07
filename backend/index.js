// index.js
import connectDB from './db/index.js'
import { processPayload } from './scripts/webhookData.js'
import fs from 'fs'
import path from 'path'
import dotenv from 'dotenv'

dotenv.config()

//const PAYLOADS_DIR = './scripts/sampleData' // Directory with JSON files
;(async () => {
  await connectDB()

  // const files = fs.readdirSync(PAYLOADS_DIR)
  // console.log(files)

  // for (const file of files) {
  //   const filePath = path.join(PAYLOADS_DIR, file)
  //   const raw = fs.readFileSync(filePath, 'utf-8')
  //   const json = JSON.parse(raw)
  //   await processPayload(json)
  // }

  // console.log('✅ All payloads processed')
  // process.exit(0)
})()
