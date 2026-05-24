import styles from "./message-list.module.css"
import React, { useState } from "react"

export default function MessageList({ chatHistory }) {
    return (
        <div className={styles.messageList}>
            {chatHistory.map((chat, index) => (
                <div 
                    key={index}
                    className=
                        {`${chat.role==="user"? styles.userChat : styles.aiChat} 
                        ${styles.chat}`}
                >
                    {chat.isImage ? (
                        <img 
                            src={URL.createObjectURL(chat.message)}
                            alt="Uploaded"
                            className={styles.image}
                        />
                    ) : (
                    chat.message
                    )}
                </div>
                )   )
            }
        </div>
    )
}