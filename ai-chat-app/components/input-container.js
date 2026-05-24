import styles from "./message-list.module.css";

import { useState } from "react";

export default function InputContainer({ setChatHistory, imageFile, setImageFile }) {
    const [userMessage, setUserMessage] = useState("");
    const [loading, setLoading] = useState(false);

    async function sendMessage() {
        if (!userMessage.trim()) return;
        setLoading(true);

        try {
            const formData = new FormData();
            formData.append("prompt", userMessage);

            if (imageFile) {
                formData.append("file", imageFile)
            }

            const response = await fetch("http://127.0.0.1:8000/uploadfile/", {
                method: "POST",
                body: formData
            });
            if (!response.ok) {
                throw new Error("Failed to get response from server")
            };

            const data = await response.json();
            if (imageFile) {
            setChatHistory((prev) => [
                    ...prev,
                    {role: "user", message:userMessage, isImage: false},
                    {role: "user", message:imageFile, isImage: true},
                    {role: "assistant", message:data.response, isImage: false}
                ]);
            } else {
                setChatHistory((prev) => [
                    ...prev,
                    {role: "user", message:userMessage, isImage: false},
                    {role: "assistant", message:data.response, isImage: false}
                ]);
            }

            setUserMessage("");
            setImageFile(null);

        } catch(error) {
            console.error("Error:", error);
            alert("Failed to send message, please try again");

        }
        setLoading(false);

        
    }

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImageFile(file);
        }

    };

    return (
        <div className={styles.inputContainer}>
            <input 
                type="text"
                placeholder="Type Message here..."
                value={userMessage}
                onChange={(e) => setUserMessage(e.target.value)} 
                className={styles.input}
            />
            <label htmlFor="image-upload" className={styles.paperClipButton}>
                📎
            </label>
            <input 
                id="image-upload"
                type="file"
                accept="image/*"
                className={styles.inputImage}
                onChange={handleImageUpload}
            />
            <button 
                className={styles.button} 
                onClick={sendMessage}
                disabled={loading}
            >{loading ? "Sending...": "Send"}</button>


        </div>
    )
}