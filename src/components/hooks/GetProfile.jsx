import { UseAuthStore } from '../../store/UseAuthStore';
import { useQuery } from '@tanstack/react-query';
import AuthAxiosInsnatce from '../../api/AuthAxiosInstance';
import { useLanguageStore } from '../../store/languageStore';

export default function useProfile() {
    const token =UseAuthStore((state)=>state.Token);
    const language = useLanguageStore((state) => state.language);
    const getProfile =async()=>{
        const response = await AuthAxiosInsnatce.get(`Profile`);
            return response.data;
    }
    return useQuery({
            queryKey: ['profile',language],
            queryFn: getProfile,
            staleTime: 1000 * 60 * 5,
            enabled:!!token

        }); 
    }
