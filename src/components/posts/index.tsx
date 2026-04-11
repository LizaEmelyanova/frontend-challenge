import { useCallback, useEffect, useRef, useState } from "react"
import { useSearchParams } from "react-router-dom"
import { PostList } from "@/components"
import { getAllCats } from "@/api"
import type { Image } from "@/types"
import { useFavouriteStore } from "@/storage"

export const Posts = () => {
    const [data, setData] = useState<Image[] | null>(null)
    const [page, setPage] = useState(1)
    const [favouriteData, setFavouriteData] = useState<Image[] | null>(null)
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [error, setError] = useState<string>('')
    const [hasMore, setHasMore] = useState(true)

    const [searchParams] = useSearchParams()
    const filter = searchParams.get("filter")

    const favouriteCats = useFavouriteStore((state) => state.favouriteCats)
    const checkIsFavourite = useFavouriteStore((state) => state.checkIsFavourite)
    const addFavouriteCat = useFavouriteStore((state) => state.addFavouriteCat)
    const removeFavouriteCat = useFavouriteStore((state) => state.removeFavouriteCat)

    const observerRef = useRef<HTMLDivElement | null>(null);

    const loadMore = useCallback(async () => {
        if (isLoading || !hasMore) return

        setIsLoading(true)
        setError('')

        getAllCats(20, page)
        .then((data) => {
            if (data.length === 0) {
                setHasMore(false)
            } else {
                const res: Image[] = data.map((item: Image) => ({
                    id: item.id,
                    url: item.url,
                    isFavourite: checkIsFavourite(item.id)
                }))
                setData(prev => prev ? [...prev, ...res] : res)
                setPage(prev => prev + 1)
            }
        })
        .catch((err) => setError(err.message))
        .finally(() => setIsLoading(false))

    }, [page, isLoading, hasMore])

    useEffect(() => {
        loadMore()
    }, [])

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && !isLoading && hasMore) {
                    loadMore();
                }
            },
            { threshold: 0.1, rootMargin: '0px 0px 200px 0px' }
        )

        if (observerRef.current) {
            observer.observe(observerRef.current);
        }
        
        return () => observer.disconnect();
    }, [loadMore, isLoading, hasMore])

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
                    {data && <PostList data={data} onClick={handleImageClick} />}
                    <div ref={observerRef} style={{ height: '20px' }} />
                    {isLoading ? <p>... загружаем еще котиков ...</p> : null}
                    {error ? <p>{error}</p> : null}
                </>
            ) : filter === "favourite" ? (
                <PostList data={favouriteData} onClick={handleImageClick} />
            ) : (
                <p>Ошибка! Такой страницы не существует</p>
            )}
        </>
    )
}