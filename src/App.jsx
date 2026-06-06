import React, { useState } from "react";


const App = () => {

  const [title, setTitle] = useState("")
  const [detail, setDetail] = useState("")
  const [task, setTask] = useState([])


  let submitHAndler = (e) => {
    e.preventDefault();
    let copytask = [...task]
    copytask.push({ title, detail })

    setTask(copytask)




    setTitle("")
    setDetail("")

  };

  let deletTask=(idx)=>{
    const copytask=[...task]
    copytask.splice(  idx,1)
    setTask(copytask)
  }
  return (
    <div className="w-full min-h-screen bg-black text-white px-8 py-4 flex-row lg:flex gap-5">
      <form
        onSubmit={submitHAndler}
        className="flex  gap-5 flex-col lg:w-1/2  "
      >
        <input
          type="text"
          placeholder="Enter a Notes Heading"
          className="border-2  rounded px-3 py-2  "
          value={title}
          onChange={(e) => {
            setTitle(e.target.value)

          }}

        />
        <textarea
          type="text"
          placeholder="Enter a Notes Details"
          className="border-2  rounded px-4 py-8 h-32 "
          value={detail}
          onChange={(e) =>
            setDetail(e.target.value)
          }
        />
        <button className="bg-white active:bg-gray-200 active:scale-95 text-black px-3 py-6 ">Add Notes</button>
      </form>

      <div className=" p-10 gap-5 lg:w-1/2 overflow-hidden lg:border-l-2">
        <h1 className="text-2xl font-medium">Your Notes</h1>
        <div id="scrol" className="flex flex-wrap gap-5 items-start overflow-auto h-full mt-5">
          {task.map((e,idx) => {
            return <div key={idx} className="relative h-50 w-40 shrink-0 bg-[url('https://images.unsplash.com/photo-1686806372726-388d03ff49c8?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')] bg-cover rounded-2xl p-4">
              <h2 className="absolute top-2 right-2 " 
              onClick={()=>{
                deletTask(idx)
              }}>
                <i className="fa-solid fa-xmark text-black cursor-pointer active:text-amber-100"></i>
              </h2>

              <h3 className="text-black font-bold leading-snug  text-xl text-center">{e.title}</h3>

              <p className="mt-2 leading-tight text-gray-700 ">{e.detail}</p>
            </div>
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
