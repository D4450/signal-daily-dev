import {get,put} from '@vercel/blob'
import {gzip,gunzip} from 'node:zlib'
import {promisify} from 'node:util'

const compress=promisify(gzip),decompress=promisify(gunzip)
// Keep the expanded, month-long briefing compact in private Blob storage.
// The old JSON key stays readable for the first refresh after migration.
export const storage={
  async read(path) {
    const options={access:'private',useCache:false}
    const compressed=await get(path+'.gz',options)
    if(compressed){
      const bytes=await new Response(compressed.stream).arrayBuffer()
      return JSON.parse((await decompress(bytes)).toString())
    }
    const file=await get(path,options)
    return file?new Response(file.stream).json():null
  },
  async write(path,data) {
    const bytes=await compress(JSON.stringify(data),{level:4})
    await put(path+'.gz',bytes,{access:'private',addRandomSuffix:false,allowOverwrite:true,contentType:'application/gzip'})
  }
}
