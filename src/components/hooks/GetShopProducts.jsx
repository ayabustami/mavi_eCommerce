import { useQuery, keepPreviousData } from '@tanstack/react-query';
import AxiosInsnatce from '../../api/AxiosInstance';
import { useLanguageStore } from '../../store/languageStore';

export default function useShopProducts(params) {
    const language = useLanguageStore((state) => state.language);

    const getShopProducts = async () => {
        const response = await AxiosInsnatce.get('Products', { params });
        return response.data.response;
    };

    return useQuery({
        queryKey: ['products', 'shop', params, language],
        queryFn: getShopProducts,
        placeholderData: keepPreviousData,
        staleTime: 1000 * 60 * 5,
    });
}