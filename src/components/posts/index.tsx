import { useEffect, useState } from "react"
import { useSearchParams } from "react-router-dom"
import { PostList } from "@/components"
import { getAllCats } from "@/api"
import type { Image } from "@/types"
import { useFavouriteStore } from "@/storage"

export const Posts = () => {
    const [data, setData] = useState<Image[] | null>(null)
    const [favouriteData, setFavouriteData] = useState<Image[] | null>(null)
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [error, setError] = useState<string>('')

    const [searchParams] = useSearchParams()
    const filter = searchParams.get("filter")

    const favouriteCats = useFavouriteStore((state) => state.favouriteCats)
    const checkIsFavourite = useFavouriteStore((state) => state.checkIsFavourite)
    const addFavouriteCat = useFavouriteStore((state) => state.addFavouriteCat)
    const removeFavouriteCat = useFavouriteStore((state) => state.removeFavouriteCat)

    useEffect(() => {
        setIsLoading(true)
        setError('')

        getAllCats()
        .then((data) => {
            const res: Image[] = data.map((item: Image) => ({
                id: item.id,
                url: item.url,
                isFavourite: checkIsFavourite(item.id)
            }))
            setData(res)
        })
        .catch((err) => setError(err.message))
        .finally(() => setIsLoading(false))
    }, [])

    useEffect(() => {
        setFavouriteData(favouriteCats)
    }, [favouriteCats])

    const handleImageClick = (img: Image) => {
        if (img.isFavourite) {
            removeFavouriteCat(img.id)
        } else {
            addFavouriteCat(img)
        }

        setData(prev => prev && prev.map(item => item.id === img.id ? {...item, isFavourite: !item.isFavourite} : item))   
    }

    return (
        <>
            {!filter ? (
                <>
                    {isLoading ? <p>Загрузка...</p> : null}
                    {error ? <p>{error}</p> : null}
                    {data && <PostList data={data} onClick={handleImageClick} />}
                </>
            ) : filter === "favourite" ? (
                <PostList data={favouriteData} onClick={handleImageClick} />
            ) : (
                <p>Ошибка! Такой страницы не существует</p>
            )}
        </>
    )
}