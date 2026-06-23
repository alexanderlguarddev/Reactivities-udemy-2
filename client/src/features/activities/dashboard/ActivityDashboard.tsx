import { Grid, Typography } from '@mui/material';
import ActivityList from './ActivityList';
import ActivityFilters from './ActivityFilters';

type Props = {
    
}

export default function ActivityDashboard({ }: Props) {
    
    return (
        <Grid container spacing={3}>
            <Grid size={8}>
                <ActivityList />
            </Grid>

            <Grid size={4}>
                <ActivityFilters />
            </Grid>
        </Grid>
    )
}
