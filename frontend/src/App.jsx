import { useState, useEffect } from 'react'
import QuoteList from './components/QuoteList'
import QuoteForm from './components/QuoteForm'

function App() {
  const [quotes, setQuotes] = useState([])
  const [editingQuote, setEditingQuote] = useState(null)
  const [loading, setLoading] = useState(true)

  const API_URL = 'http://127.0.0.1:8000/quotes'

  // Hämta alla quotes
  const fetchQuotes = async () => {
    try {
      const response = await fetch(API_URL)
      if (!response.ok) throw new Error('Kunde inte hämta citat')
      const data = await response.json()
      setQuotes(data)
    } catch (error) {
      console.error('Fel vid hämtning:', error)
      alert('Kunde inte hämta citaten från backend')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchQuotes()
  }, [])

  // Skapa nytt citat
  const addQuote = async (newQuote) => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newQuote)
      })
      if (!response.ok) throw new Error('Kunde inte skapa citat')
      
      const createdQuote = await response.json()
      setQuotes([...quotes, createdQuote])
      alert('Citat tillagt!')
    } catch (error) {
      console.error(error)
      alert('Fel vid skapande av citat')
    }
  }

  // Uppdatera citat
  const updateQuote = async (id, updatedQuote) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedQuote)
      })
      if (!response.ok) throw new Error('Kunde inte uppdatera')

      const updated = await response.json()
      setQuotes(quotes.map(q => q.id === id ? updated : q))
      setEditingQuote(null)
      alert('Citat uppdaterat!')
    } catch (error) {
      console.error(error)
      alert('Fel vid uppdatering')
    }
  }

  // Ta bort citat
  const deleteQuote = async (id) => {
    if (!window.confirm('Är du säker på att du vill ta bort detta citat?')) return

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      })
      if (!response.ok) throw new Error('Kunde inte ta bort')

      setQuotes(quotes.filter(q => q.id !== id))
      alert('Citat borttaget!')
    } catch (error) {
      console.error(error)
      alert('Fel vid borttagning')
    }
  }

  if (loading) return <div>Laddar citat...</div>

  return (
    <div style={{ padding: '20px', maxWidth: '900px', margin: '0 auto' }}>
      <h1>🌟 Antika Citat</h1>
      <p>En fullstack CRUD-applikation med FastAPI + React</p>

      <QuoteForm 
        onSubmit={editingQuote ? (data) => updateQuote(editingQuote.id, data) : addQuote}
        initialData={editingQuote}
        onCancel={() => setEditingQuote(null)}
      />

      <QuoteList 
        quotes={quotes} 
        onEdit={setEditingQuote} 
        onDelete={deleteQuote} 
      />
    </div>
  )
}

export default App