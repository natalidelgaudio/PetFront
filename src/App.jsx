import { useState, useEffect } from 'react'
import './App.css'

const API_URL = 'https://localhost:7166/Pets'

function App() {
  const [pets, setPets] = useState([])
  const [loading, setLoading] = useState(true)
  const [erro, setErro] = useState(null)

  // Estados do formulário
  const [nome, setNome] = useState('')
  const [especie, setEspecie] = useState('')
  const [idade, setIdade] = useState('')
  const [dono, setDono] = useState('')

  // Estado de edição (id do pet sendo editado, ou null)
  const [editandoId, setEditandoId] = useState(null)

  useEffect(() => {
    carregarPets()
  }, [])

  function carregarPets() {
    setLoading(true)
    fetch(API_URL)
      .then(response => {
        if (!response.ok) throw new Error('Erro ao buscar pets')
        return response.json()
      })
      .then(data => {
        setPets(data)
        setLoading(false)
      })
      .catch(err => {
        setErro(err.message)
        setLoading(false)
      })
  }

  function limparFormulario() {
    setNome('')
    setEspecie('')
    setIdade('')
    setDono('')
    setEditandoId(null)
  }

  // Salvar (POST se novo, PUT se editando)
  function salvarPet(e) {
    e.preventDefault()

    const petData = {
      nome: nome,
      especie: especie,
      idade: parseInt(idade),
      dono: dono
    }

    const url = editandoId ? `${API_URL}/${editandoId}` : API_URL
    const method = editandoId ? 'PUT' : 'POST'

    // PUT precisa do id no body
    if (editandoId) {
      petData.id = editandoId
    }

    fetch(url, {
      method: method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(petData)
    })
      .then(response => {
        if (!response.ok) throw new Error('Erro ao salvar pet')
        limparFormulario()
        carregarPets()
      })
      .catch(err => alert('Erro: ' + err.message))
  }

  // Iniciar edição (preenche o formulário com dados do pet)
  function editarPet(pet) {
    setNome(pet.nome)
    setEspecie(pet.especie)
    setIdade(pet.idade.toString())
    setDono(pet.dono)
    setEditandoId(pet.id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Deletar
  function deletarPet(id) {
    if (!confirm('Tem certeza que quer deletar esse pet?')) return

    fetch(`${API_URL}/${id}`, { method: 'DELETE' })
      .then(response => {
        if (!response.ok) throw new Error('Erro ao deletar pet')
        carregarPets()
      })
      .catch(err => alert('Erro: ' + err.message))
  }

  if (loading) return <div style={{ padding: 40 }}>Carregando pets...</div>
  if (erro) return <div style={{ padding: 40, color: 'red' }}>Erro: {erro}</div>

  return (
    <div style={{ padding: 40, fontFamily: 'Arial, sans-serif', maxWidth: 800, margin: '0 auto' }}>
      <h1>🐾 PetFront — Gerenciador de Pets</h1>

      {/* FORMULÁRIO */}
      <form
        onSubmit={salvarPet}
        style={{
          background: editandoId ? '#fff3cd' : '#f0f4f8',
          padding: 20,
          borderRadius: 8,
          marginBottom: 24,
          border: '1px solid #d0d7de'
        }}
      >
        <h2 style={{ marginTop: 0 }}>
          {editandoId ? `✏️ Editando pet #${editandoId}` : '➕ Cadastrar novo pet'}
        </h2>
        <div style={{ display: 'grid', gap: 8 }}>
          <input
            type="text"
            placeholder="Nome"
            value={nome}
            onChange={e => setNome(e.target.value)}
            required
            style={{ padding: 8, borderRadius: 4, border: '1px solid #ccc' }}
          />
          <input
            type="text"
            placeholder="Espécie"
            value={especie}
            onChange={e => setEspecie(e.target.value)}
            required
            style={{ padding: 8, borderRadius: 4, border: '1px solid #ccc' }}
          />
          <input
            type="number"
            placeholder="Idade"
            value={idade}
            onChange={e => setIdade(e.target.value)}
            required
            min="0"
            style={{ padding: 8, borderRadius: 4, border: '1px solid #ccc' }}
          />
          <input
            type="text"
            placeholder="Nome do dono"
            value={dono}
            onChange={e => setDono(e.target.value)}
            required
            style={{ padding: 8, borderRadius: 4, border: '1px solid #ccc' }}
          />
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="submit"
              style={{
                flex: 1,
                padding: 10,
                borderRadius: 4,
                background: editandoId ? '#bf8700' : '#0969da',
                color: 'white',
                border: 'none',
                cursor: 'pointer',
                fontWeight: 'bold'
              }}
            >
              {editandoId ? 'Salvar alterações' : 'Cadastrar Pet'}
            </button>
            {editandoId && (
              <button
                type="button"
                onClick={limparFormulario}
                style={{
                  padding: '10px 20px',
                  borderRadius: 4,
                  background: '#6e7681',
                  color: 'white',
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                Cancelar
              </button>
            )}
          </div>
        </div>
      </form>

      {/* LISTA */}
      <h2>Lista de Pets ({pets.length})</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {pets.map(pet => (
          <li
            key={pet.id}
            style={{
              border: '1px solid #ddd',
              borderRadius: 8,
              padding: 16,
              marginBottom: 12,
              background: '#f9f9f9',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <div>
              <h3 style={{ margin: '0 0 8px 0' }}>{pet.nome}</h3>
              <p style={{ margin: 4 }}><strong>Espécie:</strong> {pet.especie}</p>
              <p style={{ margin: 4 }}><strong>Idade:</strong> {pet.idade} anos</p>
              <p style={{ margin: 4 }}><strong>Dono:</strong> {pet.dono}</p>
              <small style={{ color: '#888' }}>ID: {pet.id}</small>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <button
                onClick={() => editarPet(pet)}
                style={{
                  padding: '8px 16px',
                  borderRadius: 4,
                  background: '#1f883d',
                  color: 'white',
                  border: 'none',
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}
              >
                Editar
              </button>
              <button
                onClick={() => deletarPet(pet.id)}
                style={{
                  padding: '8px 16px',
                  borderRadius: 4,
                  background: '#cf222e',
                  color: 'white',
                  border: 'none',
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}
              >
                Deletar
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App