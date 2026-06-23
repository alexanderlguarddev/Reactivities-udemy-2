import { Card, CardActions, Button, CardContent, CardMedia, Typography, Grid } from '@mui/material'
import { Link, useNavigate, useParams } from 'react-router';
import { useActivities } from '../../../lib/hooks/useActivities';
import ActivityDetailHeader from './ActivityDetailHeader';
import ActivityDetailInfo from './ActivityDetailInfo';
import ActivityDetailsChat from './ActivityDetailsChat';
import ActivityDetailsSidebar from './ActivityDetailsSidebar';

type Props = {
}

export default function ActivityDetailPage({  }:Props) {

  const navigate = useNavigate();
  const { id } = useParams();

  const { activity, isLoadingActivity } = useActivities(id)

  if (isLoadingActivity) return <Typography>Loading...</Typography>

  if (!activity) return <Typography>Activity not Found</Typography>

  return (
    <Grid container spacing={5}>
      <Grid size={8}>
        <ActivityDetailHeader activity={activity} />
        <ActivityDetailInfo activity={activity} />
        <ActivityDetailsChat />
      </Grid>
      <Grid size={4}>
        <ActivityDetailsSidebar />
      </Grid>
    </Grid>
  )
}
