function DetalhesAlunos(props) {
  let a = props.aluno

  if (!a) {
    return <p>nenhum aluno selecionado</p>
  }

  return (
    <div>
      <h2>Detalhes do aluno</h2>
      <br />
      <p><b>Nome:</b> {a.nome}</p>
      <p><b>Peso:</b> {a.peso} kg</p>
      <p><b>Altura:</b> {a.altura}</p>
      <p><b>Objetivo:</b> {a.objetivo}</p>
      <br />
      <button onClick={() => props.setPagina('alunos')}>Voltar</button>
    </div>
  )
}

export default DetalhesAlunos