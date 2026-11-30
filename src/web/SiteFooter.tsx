import { Link as RouterLink } from 'react-router-dom';
import { Box, Container, Link, Stack } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { Wordmark } from './Wordmark';
import { BRAND } from '../shared/brand';

const LINKS = [
  { to: '/questions', text: 'Questions' },
  { to: '/privacy', text: 'Privacy' },
  { to: '/terms', text: 'Terms' },
];

/** The footer on every public page: the wordmark and the pages people look for at the bottom. */
export function SiteFooter() {
  const { vt } = useTheme();
  const link = { color: vt.onInk, fontWeight: 600, fontSize: '0.9375rem', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } };
  return (
    <Box sx={{ bgcolor: vt.ink, color: vt.onInk }}>
      <Container maxWidth="lg" component="footer" sx={{ py: 4 }}>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={{ xs: 2.5, sm: 2 }} sx={{ alignItems: { sm: 'center' }, justifyContent: 'space-between' }}>
          <Box component={RouterLink} to="/" aria-label={`${BRAND.name} home`} sx={{ color: vt.lime, display: 'flex' }}><Wordmark height={20} /></Box>
          <Stack component="nav" aria-label="Footer" direction="row" spacing={3} useFlexGap sx={{ flexWrap: 'wrap' }}>
            {LINKS.map((l) => <Link key={l.to} component={RouterLink} to={l.to} sx={link}>{l.text}</Link>)}
            <Link href={`mailto:${BRAND.contact}`} sx={link}>Contact</Link>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
