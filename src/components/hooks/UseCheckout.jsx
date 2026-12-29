import { useMutation, useQueryClient } from '@tanstack/react-query';
import AuthAxiosInsnatce from '../../api/AuthAxiosInstance';

export default function UseCheckout() {
    const queryClient=useQueryClient();
    const checkout =async(paymentMethod)=>{
        const response = await AuthAxiosInsnatce.post(`/checkouts`,
            {paymentMethod:paymentMethod} );
            return response.data;
    }
  return useMutation({
    mutationFn:checkout,
    onSuccess:()=>{
      queryClient.invalidateQueries({queryKey:['cart']});
      queryClient.invalidateQueries({queryKey:['profile']});
      
    }
  })
}
