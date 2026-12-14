import { useState, useEffect } from 'react'
import { supabase } from '../supabaseClient'

function Treinadores() {
  const [nome, setNome] = useState('')
  const [especialidade, setEspecialidade] = useState('')
  const [telefone, setTelefone] = useState('')
  const [lista, setLista] = useState([])
  const [msg, setMsg] = useState('')

  useEffect(() => {
    buscar()
  }, [])

  async function buscar() {
    let { data } = await supabase.from('treinadores').select('*').order('id')
    setLista(data)
  }

  async function salvar() {
    if (nome == '' || especialidade == '') {
      setMsg('preenche nome e especialidade')
      return
    }

    let { error } = await supabase.from('treinadores').insert([
      { nome: nome, especialidade: especialidade, telefone: telefone }
    ])

    if (error) {
      setMsg('erro ao cadastrar')
    } else {
      setMsg('treinador cadastrado!')
      setNome('')
      setEspecialidade('')
      setTelefone('')
      buscar()
    }
  }

  async function deletar(id) {
    await supabase.from('treinadores').delete().eq('id', id)
    setMsg('treinador deletado')
    buscar()
  }

  return (
    <div>
      <h2>Treinadores</h2>
      <p>{msg}</p>

      <div className="caixa-form">
        <p>Nome</p>
        <input value={nome} onChange={(e) => setNome(e.target.value)} placeholder="nome do treinador" />
        <br /><br />
        <p>Especialidade</p>
        <input value={especialidade} onChange={(e) => setEspecialidade(e.target.value)} placeholder="ex: musculação" />
        <br /><br />
        <p>Telefone</p>
        <input value={telefone} onChange={(e) => setTelefone(e.target.value)} placeholder="ex: 24999999999" />
        <br /><br />
        <button onClick={salvar}>Cadastrar</button>
      </div>

      <br />
      <h3>Lista de treinadores ({lista.length})</h3>

      <table className="tabela">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Especialidade</th>
            <th>Telefone</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {lista.map((t) => {
            return (
              <tr key={t.id}>
                <td><b>{t.nome}</b></td>
                <td>{t.especialidade}</td>
                <td>{t.telefone}</td>
                <td>
                  <button className="btn-vermelho" onClick={() => deletar(t.id)}>Deletar</button>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>

      {lista.length == 0 && <p>Nenhum treinador cadastrado ainda.</p>}
    </div>
  )
}

export default Treinadores