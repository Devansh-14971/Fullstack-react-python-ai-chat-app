import styles from "./message-list.module.css"

export default function ChatWindow({ children }) {
    return (
        <div className={styles.chatBox}>
            {children}
        </div>
    )
}