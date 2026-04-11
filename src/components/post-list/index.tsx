import type { Image } from "@/types"
import { PostCard } from "@/components"

import styles from './styles.module.css'

export const PostList = ({
    data,
    onClick
}: {
    data: Image[] | null,
    onClick: (img: Image) => void
}) => {
    return (
        <>
            {data && data.length > 0 ? (
                <section className={styles.post_list}>
                    {data.map((img, i) => (
                        <PostCard
                            key={`${img.id}_${i}`}
                            img_url={img.url}
                            isFavourite={img.isFavourite}
                            onClick={() => onClick(img)}
                        />
                    ))}
                </section>
            ) : (
                <p>Здесь пока пусто</p>
            )}
        </>
    )
}