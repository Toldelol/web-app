import { useState, useEffect } from 'react'

function QuoteForm({ onSubmit, initialData, onCancel }) {
  const [formData, setFormData] = useState({
    text: '',
    author: '',
    origin: '',
    category: '',
    year: ''
  })

  useEffect(() => {
    if (initialData) {
      setFormData({
        text: initialData.text || '',
        author: initialData.author || '',
        origin: initialData.origin || '',
        category: initialData.category || '',
        year: initialData.year || ''
      })
    }
  }, [initialData])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const dataToSend = {
      text: formData.text,
      author: formData.author,
      origin: formData.origin,
      category: formData.category || null,
      year: formData.year ? parseInt(formData.year) : null
    }

    onSubmit(dataToSend)
    
    // Rensa formuläret om det inte är uppdatering
    if (!initialData) {
      setFormData({ text: '', author: '', origin: '', category: '', year: '' })
    }
  }

  return (
    <div style={{ marginBottom: '30px', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h2>{initialData ? 'Uppdatera citat' : 'Lägg till nytt citat'}</h2>
      
      <form onSubmit={handleSubmit}>
        <textarea
          name="text"
          placeholder="Skriv citatet här..."
          value={formData.text}
          onChange={handleChange}
          required
          rows="4"
          style={{ width: '100%', marginBottom: '10px' }}
        />
        
        <input
          type="text"
          name="author"
          placeholder="Författare (t.ex. Marcus Aurelius)"
          value={formData.author}
          onChange={handleChange}
          required
          style={{ width: '100%', marginBottom: '10px', padding: '8px' }}
        />
        
        <input
          type="text"
          name="origin"
          placeholder="Ursprung (t.ex. Antika Rom)"
          value={formData.origin}
          onChange={handleChange}
          required
          style={{ width: '100%', marginBottom: '10px', padding: '8px' }}
        />
        
        <input
          type="text"
          name="category"
          placeholder="Kategori (t.ex. Stoicism, Visdom)"
          value={formData.category}
          onChange={handleChange}
          style={{ width: '100%', marginBottom: '10px', padding: '8px' }}
        />
        
        <input
          type="text"                    // ÄNDRAT från "number" till "text"
          name="year"
          placeholder="År (t.ex. 500 BC, ca 300 f.Kr., före Kristus)"
          value={formData.year}
          onChange={handleChange}
          style={{ width: '100%', marginBottom: '10px', padding: '8px' }}
        />

        <div>
          <button type="submit" style={{ marginRight: '10px', padding: '10px 20px' }}>
            {initialData ? 'Uppdatera citat' : 'Lägg till citat'}
          </button>
          
          {initialData && (
            <button type="button" onClick={onCancel} style={{ padding: '10px 20px' }}>
              Avbryt
            </button>
          )}
        </div>
      </form>
    </div>
  )
}

export default QuoteForm