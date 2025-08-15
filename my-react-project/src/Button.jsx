
const Button = () => {

  // const handleClick = () => console.log("ouch")
  // const handleClick2 = (name) => console.log(`${name} Clkicked`)


  // return (
  //   <button onClick={() => handleClick2("adnan")} className="px-4 py-2 m-2 bg-blue-600 text-white font-semibold rounded hover:bg-blue-700 transition duration-300">
  //     Click Me
  //   </button>
  // );


  // let count = 0
  // const  handleClick = (name) => {
  //   if(count<3) {
  //     count++;
  //     console.log(`${count} Clicked` )
  //   } else {
  //     console.log(`${name} Clicking is complete`)
  //   }
  // }


  // return (
  //   <button onClick={() => handleClick("adnan")} className="px-4 py-2 m-2 bg-blue-600 text-white font-semibold rounded hover:bg-blue-700 transition duration-300">
  //     click me
  //   </button>
  // )



  const  handleClick = (e) => e.target.textContent="OUCH ";
  const handleDoubleClick = (e) => e.target.textContent="OUch2"

  return (
    <button
      onClick={(e) => handleClick(e)}
      onDoubleClick={(e) => handleDoubleClick(e)}
      className="px-4 py-2 m-2 bg-blue-600 text-white font-semibold rounded hover:bg-blue-700 transition duration-300"
    >
      click me
    </button>
  );


};




export default Button