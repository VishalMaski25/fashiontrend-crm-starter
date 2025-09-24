const express = require('express')
const fs = require('fs')
const path = require('path')
const multer = require('multer')
const cors = require('cors')
const { v4: uuidv4 } = require('uuid')

const app = express()
app.use(cors())
app.use(express.json())

const DATA_DIR = path.join(__dirname, 'data')
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR)
const PRODUCTS_FILE = path.join(DATA_DIR, 'products.json')

function readProducts(){
  if (!fs.existsSync(PRODUCTS_FILE)) return []
  try { return JSON.parse(fs.readFileSync(PRODUCTS_FILE)) } catch(e){ return [] }
}
function writeProducts(arr){ fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(arr, null, 2)) }

// seed if empty
if (!fs.existsSync(PRODUCTS_FILE)) {
  const seed = []
  for (let i=1;i<=8;i++) seed.push({ id: uuidv4(), title: `Sample Product ${i}`, brand: 'FashionTrend', description: 'Seed product' })
  writeProducts(seed)
}

// GET products
app.get('/api/products', (req,res)=>{
  const products = readProducts()
  res.json(products)
})

// GET product by id
app.get('/api/products/:id', (req,res)=>{
  const products = readProducts()
  const p = products.find(x=> x.id === req.params.id)
  if (!p) return res.status(404).json({ error: 'not found' })
  res.json(p)
})

// POST create
app.post('/api/products', (req,res)=>{
  const products = readProducts()
  const payload = req.body
  const newP = { id: uuidv4(), ...payload, created_at: new Date().toISOString() }
  products.unshift(newP)
  writeProducts(products)
  res.status(201).json(newP)
})

// PUT update
app.put('/api/products/:id', (req,res)=>{
  const products = readProducts()
  const idx = products.findIndex(x=> x.id === req.params.id)
  if (idx === -1) return res.status(404).json({ error: 'not found' })
  products[idx] = { ...products[idx], ...req.body, updated_at: new Date().toISOString() }
  writeProducts(products)
  res.json(products[idx])
})

// Imports CSV upload
const upload = multer({ dest: path.join(__dirname,'tmp') })
app.post('/api/imports', upload.single('file'), (req,res)=>{
  if (!req.file) return res.status(400).json({ error: 'no file' })
  // For demo: just respond with file info. In production, enqueue background job to parse CSV.
  res.json({ message: 'file received', filename: req.file.filename, originalname: req.file.originalname })
})

const PORT = process.env.PORT || 4000
app.listen(PORT, ()=> console.log('Backend listening on', PORT))
