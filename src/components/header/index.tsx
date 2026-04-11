import { useState } from 'react'
import styles from './styles.module.css'

interface Tabs {
    id: string
    value: string
}

const tabs: Tabs[] = [
    {id: "all", value: "Все котики"},
    {id: "likes", value: "Любимые котики"}
]

export const Header = () => {
    const [activeTab, setActiveTab] = useState<string>(tabs[0].id)

    return (
        <header className={styles.header}>
            <div className="container">
                <nav className={styles.header_nav}>
                    {tabs.map(tab => (
                        <ul
                            key={tab.id}
                            className={activeTab === tab.id ? styles.active_tab: ''}
                            onClick={() => setActiveTab(tab.id)}
                        >
                            {tab.value}
                        </ul>
                    ))}
                </nav>
            </div>
        </header>
    )
}
