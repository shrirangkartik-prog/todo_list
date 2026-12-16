import { useState, useEffect } from 'react'
import Navbar from './components/navbar'
import { v4 as uuidv4 } from 'uuid';

function App() {

  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showFinished, setShowFinished] = useState(false)

  useEffect(() => {
    let todoString = localStorage.getItem("todos")
    if (todoString) {
      let todos = JSON.parse(localStorage.getItem("todos"))
      setTodos(todos)
    }
  }, [])

  console.log("app rendered")

  const saveToLs = (params) => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }
  const toggleFinished = (e) => {
    setShowFinished(!showFinished)

  }

  const handleEdit = (e, id) => {
    let t = todos.filter(i => i.id === id)
    setTodo(t[0].todo)
    let newTodos = todos.filter(item => {
      return item.id !== id;
    });
    setTodos(newTodos)
    saveToLs()
  }


  const handleDelete = (e, id) => {
    let newTodos = todos.filter(item => {
      return item.id !== id;
    });
    setTodos(newTodos)
    saveToLs()

  }

  const handleAdd = () => {
    setTodos([...todos, { id: uuidv4(), todo, iscompleted: false }])
    setTodo("")
    saveToLs()
  }

  const handleChange = (e) => {
    setTodo(e.target.value)
  }

  const handleCheckbox = (e) => {
    let id = e.target.name;

    let index = todos.findIndex(item => {
      return item.id === id;
    })

    let newTodos = [...todos];
    newTodos[index].iscompleted = !newTodos[index].iscompleted;
    setTodos(newTodos)
    saveToLs()

  }


  return (
    <>
      <Navbar />

      <div className=" mx-2 md:container md:mx-auto my-5 rounded-xl bg-violet-100 p-5 min-h-[80vh] md:w-[45%]">
        <h1 className='font-bold text-center text-xl'>iTask - Manage Your Tasks</h1>
       
        <div className="addtodo my-5 ">
          <h2 className='text-lg font-bold'>Add a Todo</h2>

          <input onChange={handleChange} value={todo} type="text" className="w-80 bg-white border border-gray-300 rounded-md py-1 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <button onClick={handleAdd} disabled={todo.length <= 3} className=" bg-violet-800 disabled:bg-violet-700 hover:bg-violet-900 p-4 py-1 text-sm font-bold text-white rounded-md mx-4">Save</button>

        </div>

        <input onChange={toggleFinished} type="checkbox" checked={showFinished} /> show Finished

        <h2 className='text-xl font-bold'>Your Todos</h2>
        
        <div className="todos">
          {todos.length === 0 && <div className='text-gray-700'>No Todos Found</div>}
          {todos.map(item => {


            return (showFinished || !item.iscompleted) &&
              
              <div key={item.id} className="todo flex md:w-1/4 my-3 justify-between">
                <div className="flex gap-5"></div>

                <input name={item.id} onChange={handleCheckbox} type="checkbox" checked={item.iscompleted} id="" />
                <div className={item.iscompleted ? "line-through" : ""}>{item.todo}</div>
                
                <div className="buttons flex h-full">
                  <button onClick={(e) => { handleEdit(e, item.id) }} className="bg-violet-800 hover:bg-violet-900 p-2 py-1 text-white rounded-md mx-1">Edit</button>
                  <button onClick={(e) => { handleDelete(e, item.id) }} className="bg-violet-800 hover:bg-violet-900 p-2 py-1 text-white rounded-md mx-1">Delete</button>
                </div>
              </div>

          })}

        </div>
      </div>
    </>

  )
}




export default App