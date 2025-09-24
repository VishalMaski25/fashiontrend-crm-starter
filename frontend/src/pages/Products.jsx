import React, {useEffect, useState} from 'react'
import axios from 'axios'

export default function Products(){
  const [products, setProducts] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    axios.get('/api/products')
      .then(res => setProducts(res.data))
      .catch(err => { console.error(err); setProducts([]) })
      .finally(()=> setLoading(false))
  },[])

  if (loading) return <div>Loading...</div>

  return (
    <div>
      <h1>Products</h1>
      <button onClick={async ()=> {
        const title = prompt('Product title?')
        if (!title) return
        await axios.post('/api/products', { title, brand: 'FashionTrend', description: '' })
        const res = await axios.get('/api/products')
        setProducts(res.data)
      }}>+ New Product</button>
      <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:12,marginTop:12}}>
        {products.map(p=>(
          <div key={p.id} className="card">
            <h3>{p.title}</h3>
            <p className="muted">{p.brand}</p>
            <div style={{marginTop:8}}>
              <button onClick={async ()=> {
                const newTitle = prompt('Edit title', p.title)
                if (!newTitle) return
                await axios.put('/api/products/'+p.id, { title: newTitle })
                const res = await axios.get('/api/products')
                setProducts(res.data)
              }}>Edit</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
