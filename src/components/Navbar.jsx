 
 import './Navbar.css'
 import logo from '../assets/brainlogo.png'
function Navbar () {
  return (
  <nav className='container'>
    <img className='mainlogo' src={logo} alt="Techbrain"/>
    <h1 className='header'>TECH BRAIN</h1>
     <ul>
     <li><button className='btn'>Home</button></li>
     <li><button className='btn'>About</button></li>
     <li><button className='btn'>Industries</button></li>
     <li><button className='btn'>Services</button></li>
     <li><button className='btn'>Careers</button></li>
     <li><button className='btn'>Contact Us</button></li>
     </ul>
    </nav> 
  )
}

export default Navbar
