import React, {useState} from 'react'
import axios from 'axios'

export default function Imports(){
  const [file, setFile] = useState(null)
  const [msg, setMsg] = useState('')

  async function upload(e){
    e.preventDefault()
    if (!file) return alert('choose file')
    const fd = new FormData(); fd.append('file', file)
    const res = await axios.post('/api/imports', fd, { headers: {'Content-Type':'multipart/form-data'} })
    setMsg(JSON.stringify(res.data))
  }

  return (
    <div>
      <h1>Imports</h1>
      <form onSubmit={upload}>
        <input type="file" onChange={e=> setFile(e.target.files[0])} />
        <button type="submit">Upload CSV</button>
      </form>
      <pre>{msg}</pre>
    </div>
  )
}
