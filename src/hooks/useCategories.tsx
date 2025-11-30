import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from "@store/typedHook"
import { actGetCategories ,cleanUpCategories} from '@store/categories/categoriesSlice';



function useCategories() {
    const dispatch = useAppDispatch();
      const { loading, error, records } = useAppSelector((state) => state.categoriesSlice)
      
      useEffect(() => {
        const promis = dispatch(actGetCategories())
        return () => {
          dispatch(cleanUpCategories())
          promis.abort()
        }
      }, [dispatch])
    
  return ({loading,error ,records})
}

export default useCategories
