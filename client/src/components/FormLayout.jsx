import React from 'react'
import './FormLayout.scss'

const FormLayout = ({ title, children }) => {
  return (
    <div className="form-page">
       <div className="form-card">
          <h2>{title}</h2>  
          {children}
       </div>
    </div>
  )
}

export default FormLayout

/* Com o FormLayout é possivel reutilizar a estrutura do formulário em diferentes páginas,
    como login e registro, apenas alterando o conteúdo passado como children.
    e o título do formulário através da prop title.
*/