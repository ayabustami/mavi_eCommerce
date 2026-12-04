import { UseAuthStore } from '../../store/UseAuthStore';
import { useQuery } from '@tanstack/react-query';
import AuthAxiosInsnatce from '../../api/AuthAxiosInstance';
import { useLanguageStore } from '../../store/languageStore';

export default function useCart() {
    const token =UseAuthStore((state)=>state.Token);
    const language = useLanguageStore((state) => state.language);
    const getCart =async()=>{
        const response = await AuthAxiosInsnatce.get(`Carts`);
            return response.data;
    }
    return useQuery({
            queryKey: ['cart',language],
            queryFn: getCart,
            staleTime: 1000 * 60 * 5,
            enabled:!!token

        }); 
    }
