import PropTypes from "prop-types";

const Student = (props) => {
  return (
    <div className="max-w-sm w-full mx-auto bg-white border rounded-lg shadow-md p-5 mb-4">
      <h2 className="text-xl font-bold text-gray-800 mb-2">{props.name}</h2>
      <p className="text-gray-700"><span className="font-semibold">Age:</span> {props.age}</p>
      <p className="text-gray-700"><span className="font-semibold">Grade:</span> {props.grade}</p>
    </div>
  );
};

// ✅ Define prop types
Student.propTypes = {
  name: PropTypes.string,
  age: PropTypes.number,
  grade: PropTypes.string
};

// ✅ Set default values
Student.defaultProps = {
    name: "Adnan Abdullah",
    age: 22,
    grade: "A"
};

export default Student;
