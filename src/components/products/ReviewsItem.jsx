
import { Box, Typography, Grid, Rating, Stack, Paper,LinearProgress,Button,TextField ,Avatar,Chip } from '@mui/material';
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { toast } from 'react-toastify'

export default function ReviewsItem({ reviews = [], rate = 0 } ) {
    const { t } = useTranslation()
    const [myRating, setMyRating] = useState(0)
    const [myComment, setMyComment] = useState('')
    const [reviewTitle, setReviewTitle] = useState('')
    const handleSubmit = () => {
    toast.success(t('product.submitReview'))
    setReviewTitle('')
    setMyComment('')
  }
   const stars = [5, 4, 3, 2, 1].map((star) => {
        const count = reviews.filter((r) => Math.round(r.rating) === star).length
        const percent = reviews.length ? Math.round((count / reviews.length) * 100) : 0
        return { star, percent }
    })
    return <>
            <Box sx={{ mt: 10 }}>
                <Typography variant="caption" color="primary">{t('product.customerFeedback')}</Typography>
                <Typography variant="h2" sx={{ mb: 4 }}>{t('product.verifiedPurchase')}</Typography>

            <Grid container spacing={4} sx={{alignItems: 'stretch'}}>
                <Grid size={{ xs: 12, md: 4 }} >
                        <Paper sx={{ p: 5, borderRadius: 4 ,height: '100%'}}>
                            <Stack direction="row" sx={{ alignItems: 'center', gap: 2}}>
                                <Typography variant="h1">{Number(rate || 0).toFixed(1)}</Typography>
                                <Rating value={Number(rate || 0)} readOnly size="small" precision={0.5} />
                            </Stack>
                            <Typography variant="caption" color="text.secondary">{t('product.basedOn', { count: reviews.length })}</Typography>
                            <Stack sx={{ mt: 3, gap: 1.5 }}>
                                {stars.map((item) => (
                                    <Stack key={item.star} direction="row" sx={{ alignItems: 'center', gap: 2 }}>
                                    <Typography variant="caption" sx={{ width: 16 }}>{item.star}</Typography>
                                    <LinearProgress variant="determinate" value={item.percent} sx={{ flex: 1, height: 6, borderRadius: 3 }} />
                                    <Typography variant="caption" sx={{ width: 32 }}>{item.percent}%</Typography>
                                    </Stack>
                                ))}
                            </Stack>
                        </Paper>
                    </Grid>
                    <Grid size={{ xs: 12, md: 8 }}>
                    <Stack sx={{ gap: 3 }}>
                            {reviews.length === 0 && (
                            <Typography color="text.secondary">{t('product.noReviews')}</Typography>
                            )}
                            {reviews.map((review, index) => (
                                    <Paper key={index} sx={{ p: 4, borderRadius: 3 }}>
                                        <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
                                        <Stack direction="row" sx={{ alignItems: 'center', gap: 2 }}>
                                            <Avatar sx={{ width: 32, height: 32, fontSize: 13 }}>
                                            {review.userName?.slice(0, 2).toUpperCase()}
                                            </Avatar>
                                            <Box>
                                            <Stack direction="row" sx={{ alignItems: 'center', gap: 1 }}>
                                                <Typography variant="body2" sx={{ fontWeight: 600 }}>{review.userName}</Typography>
                                                <Chip size="small" color="success" variant="outlined" label={t('product.verifiedPurchase')} />
                                            </Stack>
                                            <Typography variant="caption" color="text.secondary">
                                                {new Date(review.createdAt).toLocaleDateString()}
                                            </Typography>
                                            </Box>
                                        </Stack>
                                        <Rating value={review.rating} readOnly size="small" />
                                        </Stack>

                                        <Typography color="text.secondary" variant="body2" sx={{ mt: 2 }}>
                                        {review.comment}
                                        </Typography>
                                    </Paper>
                            ))}
                            <Paper sx={{ p: 5, borderRadius: 3 }}>
                            <Typography variant="h3" sx={{ mb: 2 }}>{t('product.writeReview')}</Typography>
                            <Typography variant="caption" color="text.secondary">{t('product.overallRating')}</Typography>
                            <Box>
                                <Rating value={myRating} onChange={(e, value) => setMyRating(value)} />
                            </Box>
                             <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 3 }}>
                                {t('product.reviewTitle')}
                            </Typography>
                            <TextField fullWidth size="small" placeholder={t('product.reviewPlaceholder')} value={reviewTitle} 
                            onChange={(e) => setReviewTitle(e.target.value)}
                            />
                            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 3 }}>
                                {t('product.comment')}
                            </Typography>
                             <TextField fullWidth multiline rows={4} placeholder={t('product.commentPlaceholder')} value={myComment} onChange={(e) => setMyComment(e.target.value)} />
                            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
                                <Button variant="contained" onClick={handleSubmit}>
                                    {t('product.submitReview')}
                                </Button>
                            </Box>
                        </Paper>
                    </Stack>
                </Grid>
            </Grid>
        </Box>

</>
}