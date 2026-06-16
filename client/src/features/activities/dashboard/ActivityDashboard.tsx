import { Grid, Typography } from '@mui/material';
import ActivityList from './ActivityList';

type Props = {
    
}

export default function ActivityDashboard({ }: Props) {
    
    return (
        <Grid container spacing={3}>
            <Grid size={7}>
                <ActivityList />
            </Grid>

            <Grid size={5}>
                Activity Filters go here
            </Grid>
        </Grid>
    )
}
