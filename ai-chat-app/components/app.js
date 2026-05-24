import MessageList from "./message-list";
import Header from "./header";
import ChatWindow from "./chat-window";
import InputContainer from "./input-container"

import styles from "./message-list.module.css"

import { useState } from "react";

const App = () => {
    const [chatHistory, setChatHistory] = useState([]);
    const [imageFile, setImageFile] = useState(null);


    return (
        <div className={styles.container}>
            <Header />
            <ChatWindow> 
                <MessageList chatHistory={chatHistory}/>
            </ChatWindow>
            <InputContainer
                setChatHistory={setChatHistory}
                imageFile={imageFile}
                setImageFile={setImageFile}
            />
        </div>  
    )
};

export default App;