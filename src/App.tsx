import MainTask from "./tasks/components/MainTask"

function App() {
  return (
    <>
      <main className='w-screen pt-60'>
        <section className="max-w-150 mx-auto bg-indigo-400 rounded-md">
          <h1 className='text-2xl text-center py-3'>To Do APP</h1>
          <section className="max-w-150">
            <MainTask />
          </section>
        </section>
      </main>
    </>
  )
}

export default App
