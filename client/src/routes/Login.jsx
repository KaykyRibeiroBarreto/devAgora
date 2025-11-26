import React from 'react'
import FormLayout from '../components/FormLayout.jsx'
import '../components/Auth.scss'
// Página de Login utilizando o FormLayout para a estrutura do formulário

const Login = () => {
  return (
   <FormLayout title={"Login"}> 
      <form className='auth-form'>
        <label>
          <span>Email</span>
          <input type="email" placeholder="seuemail@exemplo.com" />
        </label>

        <label>
          <span>Senha</span>
          <input type="password" placeholder="********" />
        </label>

        <button type="submit" className="submit-btn">Entrar</button>

        <p className='redirect'>
          Não tem uma conta?
          <a href="/register"> Cadastre-se</a>
        </p>
      </form>
   </FormLayout>
  )
}

export default Login
