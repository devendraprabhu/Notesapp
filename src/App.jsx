import React, { useState } from 'react'

const App = () => {
  
  const [title, settitle] = useState('')
  const [description, setdescription] = useState('')
  const [task, settask] = useState([])
  const submithandel=(e)=>{
    e.preventDefault()
    const copyTask=[...task]
    copyTask.push({title,description})
    settask(copyTask)
    console.log(title,description)
    settitle('')
    setdescription('')
    
    }
    const deleted= ()=>{
      console.log('deleted')
      const copy=[...task]
      copy.pop()
      settask(copy)

    }
  return (
    <div>
      <h1 className='text-center text-3xl font-bold m-10'>Notes Web</h1>
      <form action="" className='flex justify-between flex-col items-center' onSubmit={
        (e)=>{
          submithandel(e)
        }

      } >
        {/* First Input */}
        <input type="text"  
        placeholder='Enter the task' className='m-10
         border-black border-2 
         p-10 text-4xl rounded-2xl' 
         value={title}
         onChange={(e)=>{
          settitle(e.target.value)
         }}
         name='task' /> <br />
         {/* Second Input */}
         <input type="text"  placeholder='Enter Description' className='m-10
         border-black border-2 p-10 text-4xl rounded-2xl' name='description'
         value={description}
         onChange={(e)=>{
          setdescription(e.target.value)
         }}
         /> <br />
         <button className='m-4 border-2 p-5 rounded-2xl bg-black text-white' >Add Notes</button>
      </form>
      <div className='bg-black w-full min-h-screen p-10'>
        <div className='bg-white h-1 w-full mb-10'></div>
         {task.map((item,index)=>{
                  return (
                    <div key={index} className='m-5 p-5 border-2 border-white rounded-2xl text-white'>
                      <h2 className='text-3xl font-bold'>{item.title}</h2>
                      <p className='text-xl mt-2'>{item.description}</p>
                      <button onClick={deleted} className='bg-white p-2 rounded-2xl text-black mt-2'>Delete</button>
                    </div>
                  )
         })}
      </div>
    </div>
  )
}

export default App