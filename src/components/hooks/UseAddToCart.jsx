import { useMutation, useQueryClient } from '@tanstack/react-query';
import AuthAxiosInsnatce from '../../api/AuthAxiosInstance';

export default function UseAddToCart() {
    const queryClient=useQueryClient();
    const addToCart =async({productId: id, count: count})=>{
        const response = await AuthAxiosInsnatce.post(`Carts`,
            {ProductId : id ,Count:count} );
            return response.data;
    }
  return useMutation({
    mutationFn:addToCart,
    onSuccess:()=>{
      queryClient.invalidateQueries({queryKey:['cart']});
      
    }
  })
}
