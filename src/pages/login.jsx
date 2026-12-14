import { useState } from 'react'
import { supabase } from '../supabaseClient'

function Login(props) {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [msg, setMsg] = useState('')

  async function entrar() {
    if (email == '' || senha == '') {
      setMsg('preenche email e senha')
      return
    }

    let { error } = await supabase.auth.signInWithPassword({
      email: email,
      password: senha
    })

    if (error) {
      setMsg('erro no login: ' + error.message)
    } else {
      setMsg('logado!')
      props.setPagina('alunos')
    }
  }

  async function criar() {
    let { error } = await supabase.auth.signUp({
      email: email,
      password: senha
    })
    if (error) {
      setMsg('erro: ' + error.message)
    } else {
      setMsg('conta criada, agora clica em entrar')
    }
  }

  return (
    <div style={{ maxWidth: 400, margin: 'auto', background: 'white', padding: 20, border: '1px solid #ccc', textAlign: 'center' }}>
      <img src="/logo.png" width="250" />
      <br /><br />
      <h2>Login</h2>
      <p>{msg}</p>
      <p style={{ textAlign: 'left' }}>Email</p>
      <input value={email} onChange={(e) => setEmail(e.target.value)} />
      <br /><br />
      <p style={{ textAlign: 'left' }}>Senha</p>
      <input type="password" value={senha} onChange={(e) => setSenha(e.target.value)} />
      <br /><br />
      <button onClick={entrar}>Entrar</button>{' '}
      <button onClick={criar}>Criar conta</button>
    </div>
  )
}

export default Login