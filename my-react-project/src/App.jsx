import Header from "./Header.jsx"
import Footer from "./Footer.jsx"
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CustomButton from "./MUI/customButton.jsx";

const theme = createTheme();

function App() {
  return (
    <ThemeProvider theme={theme}>
      <Header />
      <CustomButton />   {/* ✅ Must start with uppercase */}
      <Footer />
    </ThemeProvider>
  );
}

export default App;
