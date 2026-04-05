
import { useState } from 'react'
import { X } from 'lucide-react';
const App = () => {

  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')

  const [task, setTask] = useState([])

  
  const submitHandler = (e) => {
    e.preventDefault()
    const copyTask = [...task];

    copyTask.push({ title, details })
    setTask(copyTask);

   
    setTitle('');
    setDetails('');
  }
  const deleteNotes =(idx) =>{
   const copyTask =[...task];
    copyTask.splice(idx,1)
    setTask(copyTask)
  }
  return (
    <div className='h-screen lg:flex  bg-black text-white px-5 py-7  ' >

      <form onSubmit={submitHandler}
        className='flex  gap-4 lg:w-1/2 items-start  flex-col '>
        <h1 className='text-4xl font-bold'>Add Notes</h1>
        <input
          className='px-5 w-full py-2 border-2 font-medium outline-none rounded '
          type="text"
          placeholder='Enter Notes Heading'
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);

          }}
        />
        <textarea
          type='text'
          className='px-5  w-full h-32 py-2  font-medium flex items-start flex-row border-2 outline-none rounded'
          placeholder='Enter Details'
          value={details}
          onChange={(e) => {
            setDetails(e.target.value)
          }}
        />
        <button className=' px-5 py-2 active:scale-95 w-full font-medium outline-none rounded bg-white text-blue-300 '>Add Notes</button>

      </form>
      <div className=' p-10 lg:border-l-2 lg:w-1/2 '>
        <h1 className='text-4xl font-bold text-blue-400'>Recent Notes</h1>
        <div className='flex flex-wrap items-Start justify-start gap-5 mt-5 h-full overflow-auto '>
       
          {task.map((elem,idx) =>  
      
            ( 
               <div key={idx} className=" relative h-52 w-40  bg-cover rounded-2xl text-black p-4 bg-[url('https://imgs.search.brave.com/8Wit9w-9jlxV_FRsbLhIcpXpM6V_fnPjm1rr9LZRzQ8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMDkv/MzEzLzYyOS9zbWFs/bC90b3JuLXBhcGVy/LWNsaXAtYXJ0LWZy/ZWUtcG5nLnBuZw')]">
                <h2 className=' cursor-pointer active:scale-95 absolute top-0 right-0 m-1 bg-red-500 p-1  flex item-center justify-center rounded-full text-xs'>
                  <X  onClick={() =>{
                    deleteNotes(idx)
                  }}
                  deleteNotes color="#ffffff" strokeWidth={3} /></h2>
              <h3 className=' leading-tight text-lg font-bold p-1'>{elem.title}</h3>
              <p className=' mt-4 font-semibold text-gray-700'>{elem.details}</p>
            </div>
            )
          )}


        </div>
      </div>
    </div>
  )
}
export default App