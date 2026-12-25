import { Banner, Skills, Projects } from '../../components'
import AboutMe from '../../components/AboutMe';
import Contact from '../../components/Contact'
import Experience from '../../components/Experience'


function App() {

  return (
    <>
      <div
        // className='bg-[#efe1bd] dark:bg-gray-900 dark:text-white text-gray-900 min-h-screen'
        className=' mx-auto  '
      >
   
        <Banner />
        <Projects />
        <AboutMe />
        <Skills />
        <Experience />
        <Contact />

        <footer className="border-t border-border bg-background-secondary py-8 w-full">
          <div className="mx-auto flex  flex-col items-center justify-between gap-3 px-5 text-center sm:flex-row sm:px-8 sm:text-left">
            <p className="text-sm text-text-muted">
              © 2026 Muhammad Talha
            </p>
            <p className="text-sm text-text-muted">Built with Next.js</p>
          </div>
        </footer>

      </div>



    </>
  )
}

export default App
