import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ApiConnect from './apiConnect'
import DetailPage from './detail'
import { BrowserRouter } from 'react-router'
import AdvancedApi from './advanced'
import PostsApi from './postsAPI'


createRoot(document.getElementById('root')).render(
  <StrictMode>

  <BrowserRouter>

  <ApiConnect/>
  <DetailPage/>
  <AdvancedApi/>
  <PostsApi/>
  </BrowserRouter>

  </StrictMode>,
)
