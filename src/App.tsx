import './App.css'
import Header from "./component/Header/Header"
import Sidebar from './component/Sidebar/Sidebar'
import TeamMember from './component/TeamMember/TeamMember'

function App() {
  

  return (
    <>
      <Header />

      <div className="layout">
        
          <Sidebar>
            <TeamMember />
          </Sidebar>
        
        <main>
          
          {/*محتوا*/}
        </main>

      </div>
    </>
  )
}

export default App
