import { useState } from 'react'

type Product = {
  code: string
  description: string
  unitPrice: string
  checked: boolean
}

function ProductForm() {
  const [view, setView] = useState<"form" | "list">("form")

  const [code, setCode] = useState('')
  const [description, setDescription] = useState('')
  const [unitPrice, setUnitPrice] = useState('')
  const [checked, setChecked] = useState(false)

  const [products, setProducts] = useState<Product[]>([])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const newProduct: Product = {
      code,
      description,
      unitPrice,
      checked
    }

    setProducts([...products, newProduct])

    setCode('')
    setDescription('')
    setUnitPrice('')
    setChecked(false)

    setView("list")
  }

  if (view === "list") {
    return (
      <div style={{ padding: "20px" }}>
        <h1>Saved Products</h1>

        {products.length === 0 ? (
          <p>No products yet</p>
        ) : (
          products.map((p, index) => (
            <div key={index} style={{ marginBottom: "10px" }}>
                <button onClick={() => setView("form")}>
          Another Request
        </button>
              <p>Product info is saved</p>
              <p>Product Details:</p>
              <p><b>Code:</b> {p.code}</p>
              <p><b>Description:</b> {p.description}</p>
              <p><b>Unit Price:</b> {p.unitPrice}</p>
              <p><b>Is Active:</b> {p.checked ? "Yes" : "No"}</p>
              <hr />
            </div>
          ))
        )}

        
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} >
      <h1>Product Form</h1>
      Code:
      <input
        value={code}
        onChange={(e) => setCode(e.target.value)}
        required
      />
      <br />
      Description:
      <input
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
        style={{ width: "400px",
    height: "120px"}}
      />
      <br />
      Unit Price:
      <input
        type="number"
        value={unitPrice}
        onChange={(e) => setUnitPrice(e.target.value)}
        required
      />
      <br />
      <label>
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => setChecked(e.target.checked)}
        />
        Checked
      </label>
      <br /><br />
      <button type="submit">Submit</button>
    </form>
  )
}

export default ProductForm