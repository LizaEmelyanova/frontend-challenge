import { useState, useEffect } from "react"
import { PostCard } from "@/components/post-card"
import { getAllCats } from "@/api"

import styles from './styles.module.css'

interface Image {
    id: string
    url: string
}

export const PostList = () => {
    const [data, setData] = useState<Image[] | null>(null)
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [error, setError] = useState<string>('')

    useEffect(() => {
        setIsLoading(true)

        getAllCats()
        .then((data) => setData(data))
        .catch((err) => setError(err.message))
        .finally(() => setIsLoading(false))
    }, [])

    return (
        <>
            {isLoading ? <p>Загрузка...</p> : null}
            {error ? <p>{error}</p> : null}
            {!(isLoading || error) && data && (
                <section className={styles.post_list}>
                    {data.map(img => (
                        <PostCard key={img.id} img_url={img.url} />
                    ))}
                </section>
            )}
        </>
    )
}