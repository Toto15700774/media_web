/*
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

*/

// 顯示資料表(Table)
/*
import { useEffect, useState } from 'react'
import { supabase } from './supabase'

function App() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    fetchProducts()
  }, [])

  async function fetchProducts() {
    const { data, error } = await supabase
      .from('products')
      .select('*')

    console.log('data:', data)
    console.log('error:', error)

    if (error) {
      console.log(error)
    } else {
      setProducts(data)
    }
  }

  return (
    <div>
      <h1>產品列表</h1>

      {products.map(product => (
        <div key={product.id}>
          {product.name} - ${product.price}
        </div>
      ))}
    </div>
  )
}

export default App
*/

// 顯示資料表(Table)：影像url
/*
import { useEffect, useState } from 'react'
import { supabase } from './supabase'

function App() {
  const [videos, setVideos] = useState([])
  const [title, setTitle] = useState('')
  const [url, setUrl] = useState('')

  useEffect(() => {
    fetchVideos()
  }, [])

  async function fetchVideos() {
    const { data, error } = await supabase
      .from('videos')
      .select('*')

    console.log(data, error)
    setVideos(data)
  }

  async function addVideo() {
    const { error } = await supabase
      .from('videos')
      .insert([
        {
          title: title,
          url: url
        }
      ])

    if (error) {
      console.log(error)
    } else {
      fetchVideos() // 重新載入
      setTitle('')
      setUrl('')
    }
  }

  return (
    <div>
      <h1>影片列表</h1>
      // 新增影像
      <div>
        <input
          placeholder="影片名稱"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          placeholder="影片連結"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />

        <button onClick={addVideo}>
          新增影片
        </button>
      </div>

      <hr />

      // 顯示列表
      {videos.map(video => (
        <div key={video.id}>
          <h3>{video.title}</h3>
          <a href={video.url} target="_blank">
            觀看影片
          </a>
        </div>
      ))}
    </div>
  )
}

export default App
*/

// 超連結影像
/*
{videos.map(video => (
  <div key={video.id}>
    <h3>{video.title}</h3>

    <iframe
      width="560"
      height="315"
      src={video.url}
      title={video.title}
      frameBorder="0"
      allow="autoplay; encrypted-media"
      allowFullScreen
    ></iframe>
  </div>
))}
*/

// 上傳MP4
import { useEffect, useState } from 'react'
import { supabase } from './supabase'

function App() {
  const [videos, setVideos] = useState([])
  const [title, setTitle] = useState('')
  const [file, setFile] = useState(null)

  // 讀取影片
  useEffect(() => {
    fetchVideos()
  }, [])

  async function fetchVideos() {
    const { data, error } = await supabase
      .from('videos')
      .select('*')

    console.log('data:', data)
    console.log('error:', error)

    if (!error) {
      setVideos(data)
    }
  }

  // 上傳影片
  async function uploadVideo() {
    if (!file || !title) return

    const fileName = `${Date.now()}-${file.name}`

    // 1. 上傳檔案到 Storage
    const { error: uploadError } = await supabase.storage
      .from('videos')
      .upload(fileName, file)

    if (uploadError) {
      console.log(uploadError)
      return
    }

    // 2. 取得公開 URL
    const { data: publicUrlData } = supabase.storage
      .from('videos')
      .getPublicUrl(fileName)

    const url = publicUrlData.publicUrl

    // 3. 存進資料庫
    const { error: dbError } = await supabase
      .from('videos')
      .insert([
        {
          title: title,
          url: url
        }
      ])

    if (dbError) {
      console.log(dbError)
      return
    }

    // 4. 更新畫面
    setTitle('')
    setFile(null)
    fetchVideos()
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>影片管理系統</h1>

      {/* 上傳區 */}
      <div style={{ marginBottom: '20px' }}>
        <input
          placeholder="影片標題"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="file"
          accept="video/mp4"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button onClick={uploadVideo}>
          上傳影片
        </button>
      </div>

      <hr />

      {/* 影片列表 */}
      {/* MP4檔才能用video，YT的要用iframe */}
      {videos.map(video => (
        <div key={video.id} style={{ marginBottom: '30px' }}>
          <h3>{video.title}</h3>
          {/*
          <video width="600" controls>
            <source src={video.url} type="video/mp4" />
          </video>
          */}
          <iframe
          width="600"
          height="340"
          src={video.url}
          title={video.title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          ></iframe>
        </div>
      ))}
    </div>
  )
}

export default App

// Test1
/*
function App() {
  return (
    <div>
      <h1>Hello React</h1>
      <p>我的第一個 React 網站</p>
    </div>
  )
}

export default App
*/


// Org
/*
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
*/