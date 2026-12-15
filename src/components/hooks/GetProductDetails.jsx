import { useQuery } from '@tanstack/react-query';
import AxiosInsnatce from '../../api/AxiosInstance';
import { useLanguageStore } from '../../store/languageStore'; 

export default function useProductDetails(id) {
    const language = useLanguageStore((state) => state.language);
    const getProductDetails = async () => {
            const response= await AxiosInsnatce.get(`Products/${id}`);
        
            return response.data.response;
        }
    const {data , isLoading, error} = useQuery({
        queryKey: ['product',id, language],
        queryFn: getProductDetails,
        staleTime: 1000 * 60 * 15
    }); 
    return {product: data || [], isLoading, error};

    

}