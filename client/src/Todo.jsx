import { useState, useEffect } from "react"

function Todo({ user, onLogout }) {
  const [info, setInfo] = useState([])
  const [title, setTitle] = useState("")
  const [desc, setDesc] = useState("")
  const [editId, setEditId] = useState(null)


  const getData = () => {
    fetch("http://localhost:3000/get_all_products")
      .then(res => res.json())
      .then(data => setInfo(data))
      .catch(err => console.log(err))
  }

  useEffect(() => {
    getData()
  }, [])

  // Add / Update todo
  const addProduct = (e) => {
    e.preventDefault()
    const url = editId
      ? "http://localhost:3000/update_product/" + editId
      : "http://localhost:3000/add_product"

    fetch(url, {
      method: editId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, desc })
    })
      .then(res => res.json())
      .then(() => {
        getData()
        setTitle("")
        setDesc("")
        setEditId(null)
      })
      .catch(err => console.log(err))
  }

  // Edit todo
  const editProduct = (item) => {
    setTitle(item.title)
    setDesc(item.desc)
    setEditId(item.id)
  }

  // Delete todo
  const deleteProduct = (id) => {
    fetch("http://localhost:3000/delete_product/" + id, { method: "DELETE" })
      .then(res => res.json())
      .then(() => getData())
      .catch(err => console.log(err))
  }

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Welcome, {user.name}</h3>
        <button className="btn btn-danger" onClick={onLogout}>Logout</button>
      </div>

      <form onSubmit={addProduct} className="mb-4">
        <div className="mb-2">
          <input
            className="form-control"
            placeholder="Todo title"
            value={title}
            onChange={e => setTitle(e.target.value)}
            required
          />
        </div>
        <div className="mb-2">
          <input
            className="form-control"
            placeholder="Description"
            value={desc}
            onChange={e => setDesc(e.target.value)}
          />
        </div>
        <button className="btn btn-primary">
          {editId ? "Update" : "Add"}
        </button>
      </form>

      <ul className="list-group">
        {info.map(item => (
          <li
            key={item.id}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            <div>
              <b>{item.title}</b> — {item.desc}
            </div>
            <div>
              <button
                className="btn btn-warning btn-sm me-1"
                onClick={() => editProduct(item)}
              >
                Edit
              </button>
              <button
                className="btn btn-danger btn-sm"
                onClick={() => deleteProduct(item.id)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Todo
