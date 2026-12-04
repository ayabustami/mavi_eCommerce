import { useQuery } from '@tanstack/react-query';
import AxiosInsnatce from '../../api/AxiosInstance';
import { useLanguageStore } from '../../store/languageStore';

export default function useProducts() {
    const language = useLanguageStore((state) => state.language);
    const getProducts = async () => {
            const response= await AxiosInsnatce.get(`Products`);
            return response.data.response.data;
        }
    const {data , isLoading, error} = useQuery({
        queryKey: ['products', language],
        queryFn: getProducts,
        staleTime: 1000 * 60 * 15
    }); 
    return {products: data || [], isLoading, error};

    

}