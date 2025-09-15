import AsyncStorage from "@react-native-async-storage/async-storage";
import {FilterStatus} from "@/types/FilterStatus"


const ITEMS_STORAGE_KEY = "@compras:items"

export type ItemsStorege = {
    id: string,
    status: FilterStatus,
    description: string,
}

async function get(): Promise<ItemsStorege[]> {
    try{
        const storage = await AsyncStorage.getItem(ITEMS_STORAGE_KEY)

        return storage ?  JSON.parse(storage) : []
    }
    catch (error){
        throw new Error("GET_ITEMS: " + error)
    }
}

async function getByStatus(status:FilterStatus): Promise<ItemsStorege[]> {
    const items = await get()
    return items.filter((items) => items.status === status)
}

async function save(items: ItemsStorege[]): Promise<void> {
    try {
        await AsyncStorage.setItem(ITEMS_STORAGE_KEY, JSON.stringify(items))
    }
    catch(erro){
        throw new Error("ITEMS_SAVE:" + Error)
    }
}

async function add(newItem: ItemsStorege): Promise<ItemsStorege[]>{
    const items = await get()
    const updateItems = [ ...items, newItem]

    await save(updateItems)

    return updateItems
}


 async function remove(id: string): Promise<void>{
    const items = await get()
    const updateItems =  items.filter((items) => items.id !== id)
    await save(updateItems)
}

async function clear(): Promise<void> {
    try{
        await AsyncStorage.removeItem(ITEMS_STORAGE_KEY)
    }
    catch (error){
        throw new Error("ITEMS_CLEAR:" + error)
    }
}

async function toogleStatus(id: string): Promise<void> {
    const items = await get()

    const updateItems = items.map((items) =>
    items.id === id ? {
        ... items,
        status: items.status === FilterStatus.PENDING
        ? FilterStatus.DONE :
        FilterStatus.PENDING
    }
    :  items
    )

    await save(updateItems)
    
}

export const itemsStorege = {
    get,
    getByStatus,
    add,
    remove,
    clear,
    toogleStatus,
}