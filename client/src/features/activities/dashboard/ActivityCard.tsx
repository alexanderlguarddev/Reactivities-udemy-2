import { Button, Card, CardActions, CardContent, Typography, Chip, Box } from "@mui/material"
import { useActivities } from "../../../lib/hooks/useActivities";
import { Link } from "react-router";

type Props = {
    activity: Activity;
}

export default function ActivityCard({activity} : Props) {

  const { deleteActivity } = useActivities();

  return (
    <Card sx={{ borderRadius: 3 }}>
      <CardContent>
        <Typography variant="h5"> {activity.title} </Typography>
        <Typography sx={{ color: 'text.secondary', mb: 1 }}>{activity.date}</Typography>
        <Typography variant="body2">{activity.description}</Typography>
        <Typography variant="subtitle1">{activity.city} / {activity.venue}</Typography>
      </CardContent>
      <CardActions sx={{ display: 'flex', justifyContent: 'space-between', pb: 2 }}>
        <Chip label={activity.category} variant="outlined"></Chip>
        <Box sx={{ display: 'flex', flexDirection: 'row', gap: 3 }}>
          <Button size="medium" variant="outlined" color="error" onClick={() => deleteActivity.mutate( activity.id )} loading={deleteActivity.isPending}>Delete</Button>
          <Button component={Link} size="medium" variant="contained" to={`/activities/${activity.id}`}>View</Button>
        </Box>
      </CardActions>
    </Card>
  )
}
