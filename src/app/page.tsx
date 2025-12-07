import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import Link from 'next/link';
import PeopleIcon from '@mui/icons-material/People';
import ShieldIcon from '@mui/icons-material/Shield';

export default function Home() {
  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom>
        鈴蘭の剣 DB
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        鈴蘭の剣の攻略データベースサイトです。
      </Typography>

      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid size={{ xs: 12, sm: 6 }}>
          <Link href="/characters" style={{ textDecoration: 'none' }}>
            <Card sx={{ '&:hover': { boxShadow: 6 }, cursor: 'pointer' }}>
              <CardContent sx={{ textAlign: 'center', py: 4 }}>
                <PeopleIcon sx={{ fontSize: 48, mb: 2, color: 'primary.main' }} />
                <Typography variant="h6">キャラクター</Typography>
              </CardContent>
            </Card>
          </Link>
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <Link href="/equipments" style={{ textDecoration: 'none' }}>
            <Card sx={{ '&:hover': { boxShadow: 6 }, cursor: 'pointer' }}>
              <CardContent sx={{ textAlign: 'center', py: 4 }}>
                <ShieldIcon sx={{ fontSize: 48, mb: 2, color: 'primary.main' }} />
                <Typography variant="h6">装備</Typography>
              </CardContent>
            </Card>
          </Link>
        </Grid>
      </Grid>
    </Box>
  );
}
