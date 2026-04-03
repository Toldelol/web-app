function QuoteList({ quotes, onEdit, onDelete }) {
  return (
    <div>
      <h2>Alla citat ({quotes.length})</h2>
      
      {quotes.length === 0 ? (
        <p>Inga citat än. Lägg till några ovan!</p>
      ) : (
        <div style={{ display: 'grid', gap: '15px' }}>
          {quotes.map(quote => (
            <div key={quote.id} style={{
              border: '1px solid #ddd',
              padding: '15px',
              borderRadius: '8px',
              backgroundColor: '#f9f9f9'
            }}>
              <p style={{ fontSize: '1.1em', fontStyle: 'italic' }}>
                "{quote.text}"
              </p>
              <p><strong>{quote.author}</strong> — {quote.origin}</p>
              
              {quote.category && <p><strong>Kategori:</strong> {quote.category}</p>}
              {quote.year && <p><strong>År:</strong> {quote.year}</p>}

              <div style={{ marginTop: '10px' }}>
                <button onClick={() => onEdit(quote)} style={{ marginRight: '8px' }}>
                  Redigera
                </button>
                <button onClick={() => onDelete(quote.id)} style={{ color: 'red' }}>
                  Ta bort
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default QuoteList