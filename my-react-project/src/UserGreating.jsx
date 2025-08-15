import PropTypes from "prop-types";

const UserGreeting = ({ isLoggedIn = true, username = "sadi" }) => {
  const welcomeMessage = (
    <h2 className="text-2xl font-semibold text-green-600 text-center mt-6">
      Welcome, {username} 👋
    </h2>
  );

  const loginMessage = (
    <h2 className="text-2xl font-semibold text-red-500 text-center mt-6">
      Please login to continue
    </h2>
  );

  return isLoggedIn ? welcomeMessage : loginMessage;
};

// ✅ Prop type validation
UserGreeting.propTypes = {
  isLoggedIn: PropTypes.bool,
  username: PropTypes.string
};

export default UserGreeting;
