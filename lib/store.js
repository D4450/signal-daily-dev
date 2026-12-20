import { get, put } from '@vercel/blob'
export const storage={
  async read(path) {
    const file=await get(path,{access:'private',useCache:false})
    return file ? new Response(file.stream).json() : null
  },
  async write(path,data) {
    await put(path,JSON.stringify(data),{access:'private',addRandomSuffix:false,allowOverwrite:true,contentType:'application/json'})
  }
}
