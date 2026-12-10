import './App.scss'
import Header from './section/header.jsx'
import About from './section/about.jsx'
import Programs from './section/programs.jsx'
import Contacts from './section/contacts.jsx' 
import Footer from './section/footer.jsx'
import Line from './components/line.jsx'
import list_korotki2 from './assets/list_korotki2.svg'

function App() {

  return (
    <div className='bodypsev'>
      <div className='head_podv'>
        <Header></Header>
        <Line></Line>
      </div>
      <About></About>
      <Programs></Programs>
      <div>
        <Contacts></Contacts>
        <Line className='between'/>
        <Footer></Footer>
      </div>
      <div className='list_under_footer'>
        <img src={list_korotki2} alt="" />
      </div>
    </div>
  )
}

export default App
