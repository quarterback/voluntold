import { useNavigate } from 'react-router-dom';
import { Box, Button, Container, Stack, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { Wordmark } from '../Wordmark';
import { SiteFooter } from '../SiteFooter';
import { FONT_DISPLAY } from '../theme';
import { BRAND } from '../../shared/brand';

/** Common questions, kept off the product page. */
export function Questions() {
  const navigate = useNavigate();
  const { vt } = useTheme();
  return (
    <Box sx={{ bgcolor: vt.bg, color: vt.text, minHeight: '100vh' }}>
      <Box sx={{ bgcolor: vt.ink, color: vt.onInk }}>
        <Container maxWidth="lg" component="header" sx={{ py: 2.5 }}>
          <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
            <Box component="a" href="/" aria-label={`${BRAND.name} home`} onClick={(e: React.MouseEvent) => { e.preventDefault(); navigate('/'); }} sx={{ color: vt.lime }}><Wordmark height={26} /></Box>
            <Button variant="contained" onClick={() => navigate('/')} sx={{ bgcolor: vt.lime, color: vt.onLime, '&:hover': { bgcolor: '#F2B514' } }}>Back to {BRAND.name}</Button>
          </Stack>
        </Container>
      </Box>
      <Container maxWidth="md" component="main" sx={{ py: { xs: 8, md: 12 } }}>
        <Typography component="h1" sx={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: { xs: '3rem', md: '4.5rem' }, letterSpacing: '-0.04em', lineHeight: 0.9, mb: 6 }}>Questions</Typography>
        <Stack spacing={4}>
          {QUESTIONS.map((q) => (
            <Box key={q.q}>
              <Typography component="h2" sx={{ fontWeight: 600, fontSize: '1.25rem', mb: 0.5 }}>{q.q}</Typography>
              {q.a.map((t) => <Typography key={t} sx={{ color: vt.text2, fontSize: '1.0625rem', fontWeight: 500, lineHeight: 1.55 }}>{t}</Typography>)}
            </Box>
          ))}
        </Stack>
      </Container>
      <SiteFooter />
    </Box>
  );
}

const QUESTIONS = [
  { q: 'What does it cost?', a: ["Nothing. Request access and we'll set you up."] },
  { q: 'Who is it for?', a: ['Associations, clubs, nonprofits and community groups whose members are adults.'] },
  { q: 'Do our members need to pay dues?', a: ['No. Renewals and dues are off until you turn them on.'] },
  { q: 'What happens when a board member steps down?', a: ['Their role keeps its responsibilities, handoff notes and open tasks. The next person sees what they inherit.'] },
  { q: 'Can people apply to join?', a: ['Yes. Turn on your application page, share the link and accept each applicant.'] },
  { q: 'Do we have to move our list first?', a: ['No. Create a task, share your join link and people add themselves.'] },
  { q: 'Can we move from another system?', a: [`Yes. Upload a spreadsheet or an export, or paste a list. ${BRAND.name} recognizes common column names.`] },
  { q: 'Do members need an account?', a: ['No. Each person gets email from you and answers from any phone.'] },
  { q: 'Can we take our data with us?', a: ['Yes. Export your roster and tasks whenever you want.'] },
];
