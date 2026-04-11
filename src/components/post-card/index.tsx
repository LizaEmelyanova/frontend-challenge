import { useState } from "react"
import { Heart, HeartBorder } from "@/assets/icons"

import styles from './styles.module.css'

interface PostCardProps {
    img_url: string
    isFavourite: boolean
    onClick: () => void
}

export const PostCard = ({
    img_url,
    isFavourite,
    onClick
}: PostCardProps) => {
    const [isHovered, setIsHovered] = useState(false)
    const [isLikeHovered, setIsLikeHovered] = useState(false)

    return (
        <article
            className={styles.card}
            onMouseOver={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <img className={styles.card_img} src={img_url} alt="cat" />
            {isHovered && (
                <div
                    className={styles.card_like}
                    onMouseOver={() => setIsLikeHovered(true)}
                    onMouseLeave={() => setIsLikeHovered(false)}
                    onClick={onClick}
                >
                    {isLikeHovered || isFavourite ? (
                        <Heart color={isFavourite ? '#FF3A00' : '#F24E1E'} />
                    ) : (
                        <HeartBorder color="#F24E1E" />
                    )}
                </div>
            )}
        </article>
    )
}