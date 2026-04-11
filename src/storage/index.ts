import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Image } from "@/types"

interface FavouriteStore {
    favouriteCats: Image[]
    addFavouriteCat: (newFavorite: Image) => void
    removeFavouriteCat: (imageId: string) => void
    checkIsFavourite: (imageId: string) => boolean
    getFavouriteCats: () => Image[]
}

export const useFavouriteStore = create<FavouriteStore>()(
    persist(
        (set, get) => ({
            favouriteCats: [],

            addFavouriteCat: (newFavorite) => {
                const { favouriteCats } = get()
                set({ favouriteCats: [{...newFavorite, isFavourite: true}, ...favouriteCats] })
            },
        
            removeFavouriteCat: (imageId) => {
                const { favouriteCats } = get()
                set({ favouriteCats: favouriteCats.filter(item => item.id !== imageId) })
            },

            checkIsFavourite: (imageId) => {
                const { favouriteCats } = get()
                const isFavoriteCat = favouriteCats.find(item => item.id === imageId)
                return !!isFavoriteCat
            },
        
            getFavouriteCats: () => {
                const { favouriteCats } = get()
                return favouriteCats 
            }
        }),
        { name: 'favourite-storage' }
    )
)