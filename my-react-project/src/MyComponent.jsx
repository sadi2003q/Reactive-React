import React, {useState} from 'react'




const MyComponents = () => {
  const [name, setName] = useState("sadi");
  const [age, setAge] = useState(0);
  const [isEmployed, setIsEmployed] = useState(true);

  const updateName = () => {
    setName("Adnan Abdullah");
  };

  const updateAge = () => {
    setAge(a=a + 2);
  };

  const toggleEmployment = () => {
    setIsEmployed(!isEmployed);
  };

  return (
    <div className="p-4">
      <p className="text-white">Name: {name}</p>
      <p className="text-white">Age: {age}</p>
      <p className="text-white">Employment: {isEmployed ? "Employed" : "Unemployed"}</p>

      <button
        onClick={updateName}
        className="bg-amber-400 hover:bg-amber-500 text-black font-semibold px-4 py-2 m-2 rounded"
      >
        Update Name
      </button>

      <button
        onClick={updateAge}
        className="bg-amber-400 hover:bg-amber-500 text-black font-semibold px-4 py-2 m-2 rounded"
      >
        Increase Age by 2
      </button>

      <button
        onClick={toggleEmployment}
        className="bg-amber-400 hover:bg-amber-500 text-black font-semibold px-4 py-2 m-2 rounded"
      >
        Toggle Employment
      </button>
    </div>
  );
};

export default MyComponents