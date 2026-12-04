
import AxiosInsnatce from '../../api/AxiosInstance';
import { useQuery } from '@tanstack/react-query';
import { useLanguageStore } from '../../store/languageStore';

export default function useCategories() {
    const language = useLanguageStore((state) => state.language);
    const getCategories = async () => {
            const response= await AxiosInsnatce.get(`Categories`);

            return response.data.response.data;
        }
    const {data , isLoading, error} = useQuery({
        queryKey: ['categories',language],
        queryFn: getCategories,
        staleTime: 1000 * 60 * 15
    }); 
    return {categories: data || [], isLoading, error};

    

}