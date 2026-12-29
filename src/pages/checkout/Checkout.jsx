
import {Alert, Box, Button, Card, CircularProgress, Container,FormControlLabel, FormLabel, Grid, Radio, RadioGroup, Stack, Typography, Divider} from "@mui/material";
import useCart from "../../components/hooks/GetCart";
import CartSummary from "../../components/cart/CartSummary";
import { useState } from "react";
import UseCheckout from "../../components/hooks/UseCheckout";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";

export default function Checkout() {
  const {t} = useTranslation();
  const { data, isLoading, error } = useCart();
  const [paymentMethod, setPaymentMethod] = useState("Visa");
  const navigate=useNavigate();
  const emptyCart = !data?.items?.length

  
  const { mutate: Checkout, isPending: isPlacingOrder, isError } = UseCheckout();

  const handlePlaceOrder = () => {
    Checkout(paymentMethod, {
      onSuccess: (data) => {
        if (paymentMethod === "Visa") {
          window.location.href = data.url;
          return;
        }
        navigate("/profile/orders"); 
      },
      onError: (error) => {
        console.log("Failed", error);
      },
    });
  };

  if (isLoading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return <Alert severity="error">{error.message}</Alert>;
  }

  return (
    <Box sx={{ pt: 35, bgcolor: "background.default", minHeight: "100vh" }}>
      <Container maxWidth="lg">

        <Typography variant="h4" fontWeight={700} sx={{pb:5}}>
          {t("checkout.title")}
        </Typography>

        <Grid container spacing={3} ssx={{alignItems:"flex-start"}}>

          <Grid size={{ xs: 12, md: 7 }}>
            <Card sx={{ p: 3, borderRadius: 3 }}>

              <Stack direction="row" spacing={1} sx={{alignItems:"center"  ,mb:3}}>
                <Typography variant="h6" fontWeight={700}>
                  {t("checkout.paymentMethod")}
                </Typography>
              </Stack>

              <FormLabel>
                {t("checkout.choosePaymentMethod")}
              </FormLabel>

              <RadioGroup value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)} sx={{ gap: 2, mt: 2 }} >
                <Box sx={{ border: "1px solid", borderColor: paymentMethod === "Visa" ? "primary.main" : "divider", borderRadius: 2, p: 2, bgcolor: paymentMethod === "Visa" ? "background.paper" : "background.default"}}>
                  <FormControlLabel value="Visa" control={<Radio />}
                  label={
                      <Stack direction="row" spacing={2}>
                        <Typography fontWeight={600}>
                          {t("checkout.creditDebitCard")}
                        </Typography>
                        <Typography fontWeight={800} color="#1a4d8f">
                          VISA
                        </Typography>
                        <Typography fontWeight={800} color="#c23b50">
                          MC
                        </Typography>
                      </Stack>
                    }
                  />

                  {paymentMethod === "Visa" && (
                    <Alert severity="info" sx={{ mt: 2 }}>
                     {t("checkout.secureGatewayMessage")}.
                    </Alert>
                  )}
                </Box>
                

                <Box  sx={{
                    border: "1px solid", borderColor: paymentMethod === "Cash" ? "primary.main" : "divider", borderRadius: 2,
                    p: 2,  bgcolor: paymentMethod === "Cash" ? "background.paper" : "background.default",
                  }} >
                  <FormControlLabel  value="Cash" control={<Radio />}
                    label={
                      <Box>
                        <Typography fontWeight={600}>
                          {t("checkout.cashOnDelivery")}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {t("checkout.payWhenArrives")}
                        </Typography>
                      </Box>
                    }
                  />
                </Box>
              </RadioGroup>

              {isError && (
                <Alert severity="error" sx={{ mt: 2 }}>
                  {t("checkout.paymentError")}
                </Alert>
              )}


            </Card>
          </Grid>

          <Grid size={{ xs: 12, md: 5 }}>
            <Card sx={{ p: 3, borderRadius: 3 }}>
              <CartSummary cart={data} />
              <Button variant="contained" fullWidth onClick={handlePlaceOrder} sx={{ py: 1.5, fontWeight: 700 }}  disabled={isPlacingOrder || emptyCart}>
               {isPlacingOrder ? <CircularProgress size={24} /> : t('cart.placeOrder')}
                </Button>
            </Card>
          </Grid>

        </Grid>
      </Container>
    </Box>
  );
}
