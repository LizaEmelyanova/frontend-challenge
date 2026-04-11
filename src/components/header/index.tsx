import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'

import styles from './styles.module.css'

interface Tabs {
    id: string
    value: string
}

const tabs: Tabs[] = [
    {id: "all", value: "Все котики"},
    {id: "favourite", value: "Любимые котики"}
]

export const Header = () => {
    const [activeTab, setActiveTab] = useState<string>(tabs[0].id)

    const [searchParams, setSearchParams] = useSearchParams()

    const handleSetActiveTab = (id: string) => {
        if (id !== 'all') {
            setSearchParams({ filter: id })
        } else {
            setSearchParams({})
        }
    }

    useEffect(() => {
        const filter = searchParams.get("filter")
        setActiveTab(filter || tabs[0].id)
    }, [searchParams])

    return (
        <header className={styles.header}>
            <div className="container">
                <nav className={styles.header_nav}>
                    {tabs.map(tab => (
                        <ul
                            key={tab.id}
                            className={activeTab === tab.id ? styles.active_tab: ''}
                            onClick={() => handleSetActiveTab(tab.id)}
                        >
                            {tab.value}
                        </ul>
                    ))}
                </nav>
            </div>
        </header>
    )
}
