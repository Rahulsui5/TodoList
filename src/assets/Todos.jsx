// import React, { useState } from 'react'
// import InputData from './InputData'
// const Todos = () => {
//   const [check, setCheck] = useState(true)
//   const showed=()=>{
//     setCheck(!check)
//   }
//   let date=new Date()
//   return (
//     <div className='grid gap-7 grid-cols-1 lg:grid-cols-2 justify-items-center mt-16'>
//       {/* <InputData/> */}
//         <div className='rounded-sm hover:scale-105 duration-500 h-72 w-[90vw] sm:w-96 bg-slate-300 shadow-xl flex flex-col justify-center items-center'>
//             <div className='h-14 w-14 border-dotted border-2 border-black text-5xl rounded-full flex justify-center items-center pb-2.5 hover:rotate-180 cursor-pointer duration-500'>+</div>
//             <p>Add New Task</p>
//         </div>
//         <div className='rounded-sm hover:scale-105 duration-500 h-72 w-[90vw] sm:w-96 bg-slate-300 shadow-xl flex flex-col justify-center items-center'>
//             <div className='h-14 w-14 border-dotted border-2 border-black text-5xl rounded-full flex justify-center items-center pb-2.5 hover:rotate-[225deg] rotate-45 cursor-pointer duration-500'>+</div>
//             <p>Delete All</p>
//         </div>
//         <div  className='rounded-sm hover:scale-105 duration-500 h-72 w-[90vw] sm:w-96 bg-slate-300 shadow-xl flex flex-col justify-center items-center px-10 text-gray-700 '>
//           <input type="text" value={"title"} name="" id="" className='outline-none border-none bg-slate-300 text-black font-bold text-xl text-start w-full '/>
//           <textarea className='overflow-y-auto h-40 outline-none border-none bg-slate-300' cols={40}>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis deserunt ducimus, minus eveniet aliquid laborum dolores qui enim maxime provident asperiores soluta hic alias, ad repellendus, molestias accusantium a eligendi? Fugiat quia debitis saepe quidem neque voluptatem cum pariatur necessitatibus! Placeat, culpa? Dolores in molestias repudiandae iure eius, incidunt consequuntur!</textarea>
//           <div className='flex justify-around w-full items-center border-t pt-5 border-black'>
//           {/* <div>September 6,2025</div> */}
//           <div>{date.toLocaleString('en-us',{month:'long'})} {date.getDate()},{date.getFullYear()}</div>
//           <div className=' cursor-pointer text-3xl'  style={{display:`${check==true?"block":"none"}`}} onClick={showed}>...</div>
//           <div className=' flex flex-col w-24 rounded-md bg-white duration-500' style={{display:`${check==true?"none":"block"}`}}>
//             <div className='border py-2 px-1 hover:bg-gray-500 hover:text-white cursor-pointer'>✏️Edit</div>
//             <div className='border py-2 px-1 hover:bg-gray-500 hover:text-white cursor-pointer'>🗑️Delete</div>
//           </div>
//           </div>
//         </div>
//     </div>
//   )
// }
// export default Todos
