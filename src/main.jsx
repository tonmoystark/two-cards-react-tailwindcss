import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Card from './Components/Card.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Card 
    title = "Ben 10 Series book" 
    info = "A popular animated series featuring a boy with a magical watch." 
    price= "25"
    img = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzeOGwFYkXBmuv_D9t_0Z-6kxBzqV3XRf9sA&s"
    />
    <Card 
    title = "Harry Potter Series Book"
    info="Welcome to Hogwarts. Just like Harry, you are about to discover a world of magic, mystery, and friendship beyond your wildest dreams." 
    price= "40"
    img = "https://w0.peakpx.com/wallpaper/296/56/HD-wallpaper-harry-potter-top-best-harry-potter-cool-harry-potter.jpg"
    />
  </StrictMode>,
)
