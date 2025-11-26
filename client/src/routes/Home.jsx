import React from 'react'
import { Link } from 'react-router-dom'
import '../components/Home.scss';

const Home = () => {

  const posts = [
    {
      id: 1, title: 'Introdução ao React',
      content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eget ligula eu lectus lobortis condimentum. Aliquam nonummy auctor massa. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla at risus. Quisque purus magna, auctor et, sagittis ac, posuere eu, lectus. Nam mattis, felis ut adipiscing',
      img: "https://i.pinimg.com/1200x/9b/4e/e0/9b4ee057076232fb57c48cf80947f8a7.jpg"
    },
    {
      id: 2, title: 'Como usar hooks',
      content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eget ligula eu lectus lobortis condimentum. Aliquam nonummy auctor massa. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla at risus. Quisque purus magna, auctor et, sagittis ac, posuere eu, lectus. Nam mattis, felis ut adipiscing',
      img: "https://i.pinimg.com/1200x/9b/4e/e0/9b4ee057076232fb57c48cf80947f8a7.jpg"
    },
    {
      id: 3, title: 'Avançando com React',
      content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eget ligula eu lectus lobortis condimentum. Aliquam nonummy auctor massa. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla at risus. Quisque purus magna, auctor et, sagittis ac, posuere eu, lectus. Nam mattis, felis ut adipiscing',
      img: "https://i.pinimg.com/1200x/9b/4e/e0/9b4ee057076232fb57c48cf80947f8a7.jpg"
    },
  ]
  return (
    <section className='home-page'> 
      <div className='posts-list'>
        {posts.map(post => (
          <div className='post' key={post.id}>
            <div className='img-container'>
              <img src={post.img} alt={post.title} />
            </div>
            <div className='post-info'>
              {/* Vamos estar linkando para a página do post */}
              <Link to={`/post/${post.id}`}>
                <h3>{post.title}</h3>
                <p>{post.content}</p>
                <button>Ler mais</button>
              </Link>
            </div>
          </div>
        ))}

      </div>
    </section>
  )
}

export default Home

 {/* 
    Transformamos os array de posts em componentes, renderizando com map.


 */}
