import { useState } from 'react'
import './App.css'
import Login from './pages/login'
import Alunos from './pages/Alunos'
import Treinadores from './pages/Treinadores'
import DetalhesAlunos from './pages/DetalhesAlunos'

function App() {
  const [pagina, setPagina] = useState('login')
  const [alunoEscolhido, setAlunoEscolhido] = useState(null)

  function verDetalhes(aluno) {
    setAlunoEscolhido(aluno)
    setPagina('detalhes')
  }

  if (pagina == 'login') {
    return (
      <div>
        <div className="topo">
          <h2>Academia Fit</h2>
          <p>alunos e treinadores</p>
        </div>
        <br />
        <Login setPagina={setPagina} />
      </div>
    )
  }

  return (
    <div>
      <div className="topo">
        <h2>Academia Fit</h2>
        <p>alunos e treinadores</p>
      </div>

      <div className="layout">
        <div className="menu">
          <p><b>Menu</b></p>
          <button onClick={() => setPagina('alunos')}>Alunos</button>
          <button onClick={() => setPagina('treinadores')}>Treinadores</button>
          <button onClick={() => setPagina('login')}>Sair</button>
        </div>

        <div className="conteudo">
          {pagina == 'alunos' && <Alunos verDetalhes={verDetalhes} />}
          {pagina == 'treinadores' && <Treinadores />}
          {pagina == 'detalhes' && <DetalhesAlunos aluno={alunoEscolhido} setPagina={setPagina} />}
        </div>
      </div>
    </div>
  )
}

export default App