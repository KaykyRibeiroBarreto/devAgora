import "../components/Auth.scss";
import FormLayout from "../components/FormLayout";
import React from "react";

const Register = () => {
  return (
    <FormLayout title={"Criar Conta"}>
      <form className="auth-form">
        <label>
          <span>Nome</span>
          <input type="text" placeholder="Seu nome completo" />
        </label>

        <label>
          <span>Email</span>
          <input type="email" placeholder="seuemail@exemplo.com" />
        </label>

        <label>
          <span>Senha</span>
          <input type="password" placeholder="********" />
        </label>

        <button type="submit" className="submit-btn">
          Cadastrar
        </button>

        <p className="redirect">
          Já tem uma conta?
          <a href="/login"> Faça login</a>
        </p>
      </form>
    </FormLayout>
  );
};

export default Register;
