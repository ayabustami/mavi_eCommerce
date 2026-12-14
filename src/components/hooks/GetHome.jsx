import { useQuery } from '@tanstack/react-query';
import AuthAxiosInsnatce from '../../api/AuthAxiosInstance';
import { useLanguageStore } from '../../store/languageStore';

export default function useHome() {
    const language = useLanguageStore((state) => state.language);
    const getHome =async()=>{
        const response = await AuthAxiosInsnatce.get(`Home`,
            
        );
            return response.data.response;

   }

       const {data , isLoading, error} = useQuery({
        queryKey: ['home',language],
        queryFn: getHome,
        staleTime: 1000 * 60 * 15
    }); 
    return {home: data || [], isLoading, error};

    }
