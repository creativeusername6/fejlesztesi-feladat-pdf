import React from "react";
import './App.css'
import FileUpload from "./components/FileUpload.tsx";

const App: React.FC = () => {

    return (
        <div>
            <h1>Töltsön fel egy PDF-et.</h1>
            <FileUpload />
        </div>
    )
}

export default App
