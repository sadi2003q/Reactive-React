import { useState } from "react";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";

export default function CustomButton() {
  const [showAlert, setShowAlert] = useState(false);

  const printWorking = () => {
    setShowAlert(showAlert == true ? false : true); // ✅ this triggers React to re-render
  };

  return (
    <>
      <Button
        variant="contained"
        color="secondary"
        onClick={printWorking}
      >
        Contained
      </Button>

      {showAlert && (
        <Alert severity="success" sx={{ mt: 2 }} className="w-[200px]">
          Button is Pressed
        </Alert>
      )}
    </>
  );
}
