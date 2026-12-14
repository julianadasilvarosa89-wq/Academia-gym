import { useState, useEffect } from 'react'
import { supabase } from '../supabaseClient'

function Alunos(props) {
  const [nome, setNome] = useState('')
  const [peso, setPeso] = useState('')
  const [altura, setAltura] = useState('')
  const [objetivo, setObjetivo] = useState('')
  const [lista, setLista] = useState([])
  const [editando, setEditando] = useState(null)
  const [msg, setMsg] = useState('')

  useEffect(() => {
    buscar()
  }, [])

  async function buscar() {
    let { data } = await supabase.from('alunos').select('*').order('id')
    setLista(data)
  }

  async function salvar() {
    if (nome == '' || peso == '' || altura == '' || objetivo == '') {
      setMsg('preenche tudo')
      return
    }

    if (editando == null) {
      // cadastrar
      let { error } = await supabase.from('alunos').insert([
        { nome: nome, peso: peso, altura: altura, objetivo: objetivo }
      ])
      if (error) {
        setMsg('erro ao cadastrar')
      } else {
        setMsg('aluno cadastrado!')
        setNome('')
        setPeso('')
        setAltura('')
        setObjetivo('')
        buscar()
      }
    } else {
      // atualizar
      let { error } = await supabase.from('alunos').update({
        nome: nome, peso: peso, altura: altura, objetivo: objetivo
      }).eq('id', editando)

      if (error) {
        setMsg('erro ao atualizar')
      } else {
        setMsg('aluno atualizado!')
        setEditando(null)
        setNome('')
        setPeso('')
        setAltura('')
        setObjetivo('')
        buscar()
      }
    }
  }

  function pegarPraEditar(a) {
    setNome(a.nome)
    setPeso(a.peso)
    setAltura(a.altura)
    setObjetivo(a.objetivo)
    setEditando(a.id)
  }

  async function deletar(id) {
    await supabase.from('alunos').delete().eq('id', id)
    setMsg('aluno deletado')
    buscar()
  }

  return (
    <div>
      <h2>Alunos</h2>
      <p>{msg}</p>

      <div className="caixa-form">
        <p>Nome</p>
        <input value={nome} onChange={(e) => setNome(e.target.value)} placeholder="nome do aluno" />
        <br /><br />
        <p>Peso</p>
        <input value={peso} onChange={(e) => setPeso(e.target.value)} placeholder="ex: 70" />
        <br /><br />
        <p>Altura</p>
        <input value={altura} onChange={(e) => setAltura(e.target.value)} placeholder="ex: 1.75" />
        <br /><br />
        <p>Objetivo</p>
        <input value={objetivo} onChange={(e) => setObjetivo(e.target.value)} placeholder="ex: ganhar massa" />
        <br /><br />
        <button onClick={salvar}>
          {editando == null ? 'Cadastrar' : 'Atualizar'}
        </button>
      </div>

      <br />
      <h3>Lista de alunos ({lista.length})</h3>

      <table className="tabela">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Peso</th>
            <th>Altura</th>
            <th>Objetivo</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {lista.map((a) => {
            return (
              <tr key={a.id} onClick={() => props.verDetalhes(a)}>
                <td><b>{a.nome}</b></td>
                <td>{a.peso} kg</td>
                <td>{a.altura} m</td>
                <td>{a.objetivo}</td>
                <td>
                  <button onClick={(e) => { e.stopPropagation(); pegarPraEditar(a) }}>Editar</button>{' '}
                  <button className="btn-vermelho" onClick={(e) => { e.stopPropagation(); deletar(a.id) }}>Deletar</button>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>

      {lista.length == 0 && <p>Nenhum aluno cadastrado ainda.</p>}
      <p>clica numa linha pra ver os detalhes</p>
    </div>
  )
}

export default Alunos