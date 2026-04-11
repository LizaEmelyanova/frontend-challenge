import { useState } from "react"
import { Heart, HeartBorder } from "@/assets/icons"

import styles from './styles.module.css'


interface PostCardProps {
    img_url: string
    // isLike: boolean
}

export const PostCard = ({
    img_url
}: PostCardProps) => {
    const [isHovered, setIsHovered] = useState(false)
    const [isLikeHovered, setIsLikeHovered] = useState(false)

    return (
        <article
            className={styles.card}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <img className={styles.card_img} src={img_url} alt="" />
            {isHovered && (
                <div
                    className={styles.card_like}
                    onMouseEnter={() => setIsLikeHovered(true)}
                    onMouseLeave={() => setIsLikeHovered(false)}
                >
                    {isLikeHovered ? (
                        <Heart color="#F24E1E" />
                    ) : (
                        <HeartBorder color="#F24E1E" />
                    )}
                </div>
            )}
        </article>
    )
}