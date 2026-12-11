import { Alert, Box, Button, Card, CircularProgress, Container, FormControlLabel, FormLabel, Grid, Radio, RadioGroup, Stack, Typography } from "@mui/material";
import useCart from "../../components/hooks/GetCart";
import { UseAuthStore } from "../../store/UseAuthStore";
import CartItems from "../../components/cart/CartItems";
import CartSummary from "../../components/cart/CartSummary";
import { useState } from "react";
import UseCheckout from "../../components/hooks/UseCheckout";


export default function Checkout() {
  const { data, isLoading, error } = useCart()
  const [paymentMethod , setPaymentMethod] =useState("Visa");
  console.log(paymentMethod);
  const {mutate:Checkout,isPending:isPlacingOrder ,isError}=UseCheckout();
  const handlePlaceOrder = () => {
  Checkout(paymentMethod, {
    onSuccess: (data) => {
      if(paymentMethod=="Visa"){
        window.location.href =data.url;
        return;
      }
      console.log("Done", data);
    },
    onError: (error) => {
      console.log("Failed", error);
    },
  });
};

  if (isLoading) {
        return (
            <Box sx={{display:"flex", justifyContent:"center", mt:10}}>
                <CircularProgress />
            </Box>
        );
    }

    if (error) {
        return (
            <Alert severity="error">
                {error.message}
            </Alert>
        );
    }
  return <>
  <Box sx={{py:'4'}}>
    <Typography variant="h4" sx={{mb:4}}>Checkout</Typography>
    <Container maxWidth="lg"  sx={{ py: 30 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center',mb: 4 }}>
                <Typography variant="h4" fontWeight={700}>
                    Shopping Cart
                </Typography>

            </Box>

            <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: 8 }}>
                    <Stack spacing={2}>
                        {data?.items.map((item) => (
                                    <CartItems key={item.productId} item={item} />
                                ))}
                    </Stack>
                </Grid>
                <Grid size={{ xs: 12, md: 4  }}>
                    <Card sx={{ p: 5 ,mb:3 }}>
                        <CartSummary cartItems={data?.items??[]} />
                    </Card>
                    <Card sx={{ p: 5 ,mb:3 }}>
                      <FormLabel name="paymentMethodGroup" >Payment Method</FormLabel>
                      <RadioGroup value={paymentMethod} onChange={(e=>setPaymentMethod(e.target.value))}>
                          <FormControlLabel value="cashOnDelivery" control={<Radio/>} label="Cash on Delivery"/>
                          <FormControlLabel value="Visa" control={<Radio/>} label="Visa"/>
                      </RadioGroup>
                      <Button  variant='contained' onClick={handlePlaceOrder} fullWidth> Place Order</Button> 
                    </Card>
                </Grid>

            </Grid>
        </Container>
        
  </Box>
  
  </>
}
