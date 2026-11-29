import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Button, Container, Stack, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { Wordmark } from '../Wordmark';
import { FONT_DISPLAY } from '../theme';
import { BROWSER_DEMO } from '../demoMode';
import { BRAND } from '../../shared/brand';

/** The product page. Everyone lands here; signed-in people get a button into the app. */
export function Home() {
  const navigate = useNavigate();
  const { vt } = useTheme();

  const [signedIn, setSignedIn] = useState(false);
  useEffect(() => {
    fetch('/api/me', { credentials: 'same-origin' }).then((r) => setSignedIn(r.ok)).catch(() => {});
  }, []);

  // The browser demo has no sign-in, so its only way in is the demo.
  const demo = () => navigate(BROWSER_DEMO || signedIn ? '/start?demo=1' : '/login?next=' + encodeURIComponent('/start?demo=1'));
  // On the live site, new organizations sign up here. The browser demo has no accounts.
  const enter = () => navigate(signedIn ? '/start' : '/signup');
  const enterLabel = signedIn ? `Open ${BRAND.name}` : 'Request free access';
  const signIn = () => navigate('/login');

  const lime = { bgcolor: vt.lime, color: vt.onLime, '&:hover': { bgcolor: '#B3E12A' } };
  const inkButton = { bgcolor: vt.ink, color: vt.onInk, '&:hover': { bgcolor: '#2A2550' } };
  const outlineOnInk = { color: vt.onInk, borderColor: vt.onInk, '&:hover': { borderColor: vt.onInk, bgcolor: 'rgba(255,255,255,0.08)' } };
  const outlineOnLime = { color: vt.ink, borderColor: vt.ink, '&:hover': { borderColor: vt.ink, bgcolor: 'rgba(20,17,43,0.06)' } };
  const display = { fontFamily: FONT_DISPLAY, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 0.95 };
  const h2 = { ...display, fontSize: { xs: '2.25rem', md: '3.5rem' }, mb: 3 };
  const body = { fontSize: { xs: '1.0625rem', md: '1.25rem' }, lineHeight: 1.5 };
  const shot = { borderRadius: `${vt.radius}px`, overflow: 'hidden', bgcolor: vt.surface, boxShadow: vt.shadowPop };
  const gap = { xs: 10, md: 18 };

  return (
    <Box sx={{ bgcolor: vt.bg, color: vt.text }}>
      <Box sx={{ bgcolor: vt.ink, color: vt.onInk, overflow: 'hidden' }}>
        <Container maxWidth="lg" component="header" sx={{ py: 2.5 }}>
          <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
            <Box sx={{ color: vt.lime }}><Wordmark height={26} /></Box>
            <Stack direction="row" spacing={1}>
              {BROWSER_DEMO ? (
                <Button variant="contained" onClick={demo} sx={lime}>Try the demo</Button>
              ) : (
                <>
                  {!signedIn && <Button onClick={signIn} sx={{ color: vt.onInk }}>Sign in</Button>}
                  <Button variant="contained" onClick={enter} sx={lime}>{enterLabel}</Button>
                </>
              )}
            </Stack>
          </Stack>
        </Container>

        <Container maxWidth="lg" sx={{ pt: { xs: 7, md: 12 }, pb: { xs: 22, md: 34 } }}>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '3fr 2fr' }, gap: { xs: 7, md: 8 }, alignItems: 'end' }}>
            <Box>
              <Typography component="h1" sx={{ ...display, fontSize: { xs: '2.9rem', sm: '4.75rem', md: '5.5rem', lg: '6.25rem' }, letterSpacing: '-0.045em', lineHeight: 0.88, mb: 4, whiteSpace: 'nowrap' }}>
                Everyone gets<Box component="br" />
                <Box component="em" sx={{ fontStyle: 'italic', color: vt.lime }}>the ball.</Box>
              </Typography>
              <Typography sx={{ ...body, fontSize: { xs: '1.125rem', md: '1.375rem' }, color: vt.onInk, maxWidth: 560, mb: 4 }}>
                {`${BRAND.name} is ${BRAND.description[0].toLowerCase()}${BRAND.description.slice(1)}`}
              </Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
                {!BROWSER_DEMO && <Button variant="contained" size="large" onClick={enter} sx={lime}>{enterLabel}</Button>}
                <Button variant={BROWSER_DEMO ? 'contained' : 'outlined'} size="large" onClick={demo} sx={BROWSER_DEMO ? lime : outlineOnInk}>Try the demo</Button>
              </Stack>
              {!BROWSER_DEMO && <Typography sx={{ color: vt.onInk2, mt: 2, fontSize: '0.9375rem' }}>Free for every organization. Unlimited people.</Typography>}
            </Box>
            <Box sx={{ display: 'flex', justifyContent: { xs: 'center', md: 'flex-end' } }}>
              <Box sx={{ width: { xs: 280, md: 340 }, borderRadius: '28px', overflow: 'hidden', boxShadow: '0 30px 80px rgba(0,0,0,0.45)', transform: { md: 'rotate(3deg)' }, border: `6px solid ${vt.lime}` }}>
                <img src="/screens/volunteer.png" alt="A volunteer's phone: a request to drive donation pickups, with the time, the place, who to find, what to bring and the Accept and Decline buttons" style={{ display: 'block', width: '100%' }} />
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg" component="main" sx={{ mt: { xs: -16, md: -26 } }}>
        <Box sx={{ ...shot, mb: gap }}>
          <img src="/screens/today.png" alt="Today: the decisions waiting, this week's work and capacity" style={{ display: 'block', width: '100%' }} />
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '5fr 6fr' }, gap: { xs: 3, md: 8 }, mb: gap }}>
          <Typography component="h2" sx={{ ...h2, mb: 0 }}>A big list means little if the same few people do everything.</Typography>
          <Box sx={{ pt: { md: 1 } }}>
            {[
              'Most groups keep their people in a spreadsheet and their asks in a group chat.',
              'The reliable few get asked again, and everyone else waits to be asked.',
              `${BRAND.name} asks the right people for each job and spreads the work across your list.`,
            ].map((t) => <Typography key={t} sx={{ ...body, color: vt.text2, mb: 1.5 }}>{t}</Typography>)}
          </Box>
        </Box>

        <Stack spacing={gap} sx={{ mb: gap }}>
          {PILLARS.map((p, i) => <Feature key={p.title} n={i + 1} {...p} flip={i % 2 === 1} />)}
        </Stack>
      </Container>

      <Box sx={{ bgcolor: vt.lime, color: vt.ink }}>
        <Container maxWidth="lg" sx={{ py: { xs: 10, md: 16 } }}>
          <Typography component="h2" sx={{ ...display, fontSize: { xs: '3rem', md: '5.5rem' }, letterSpacing: '-0.045em', lineHeight: 0.9, mb: 3, maxWidth: 900 }}>
            Put your list <Box component="em" sx={{ fontStyle: 'italic' }}>to work.</Box>
          </Typography>
          <Typography sx={{ ...body, mb: 4, maxWidth: 520 }}>{BROWSER_DEMO ? 'Pick a sample organization and follow the guide through every feature.' : 'Request access now, or try it first with sample data.'}</Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
            {!BROWSER_DEMO && <Button variant="contained" size="large" onClick={enter} sx={inkButton}>{enterLabel}</Button>}
            <Button variant={BROWSER_DEMO ? 'contained' : 'outlined'} size="large" onClick={demo} sx={BROWSER_DEMO ? inkButton : outlineOnLime}>Try the demo</Button>
          </Stack>
        </Container>
      </Box>

      <Box sx={{ bgcolor: vt.ink, color: vt.onInk }}>
        <Container maxWidth="lg" component="footer" sx={{ py: 4 }}>
          <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
            <Box sx={{ color: vt.lime }}><Wordmark height={20} /></Box>
            <Button size="small" onClick={() => navigate('/questions')} sx={{ color: vt.onInk, ml: 'auto', mr: 1 }}>Questions</Button>
            {!BROWSER_DEMO && <Button size="small" onClick={signedIn ? enter : signIn} sx={{ color: vt.onInk }}>{signedIn ? enterLabel : 'Sign in'}</Button>}
          </Stack>
        </Container>
      </Box>
    </Box>
  );
}

// What the tool is for, in the owner's order.
const PILLARS = [
  {
    title: 'Find the work',
    lines: ['Start from what you need to run, like a Saturday delivery or a fall food drive.', `${BRAND.name} breaks it into the assignments it can't happen without and shows where you have nobody.`],
    img: '/screens/need-detail.png', alt: 'The Saturday delivery need: two assignments ready, three gaps and 20 eligible people, with a driver shift that has no match',
  },
  {
    title: 'Mobilize people on short notice',
    lines: ['Pick a task and see everyone who fits, sorted and ready to ask.', 'Each person gets a private link in the email or text you already use, and answers with Accept or Decline from their phone.'],
    img: '/screens/ask.png', alt: 'Asking people for a driver shift: four who fit, never asked first, and a list of who is not eligible and why',
  },
  {
    title: 'Hours, dues and records in one place',
    lines: ['Hours count themselves when a shift is over.', 'Dues, renewals and the details you keep in spreadsheets live with each person, with a report of who is due.'],
    img: '/screens/roster.png', alt: "The people list for a coaches association, with each member's category",
  },
  {
    title: 'Keep everything when leadership turns over',
    lines: ['New officers find the notes, open work and history the last ones left.', 'Export your people and tasks whenever you want.'],
    img: '/screens/roles.png', alt: 'The Roles screen, with who holds each position and when their term ends',
  },
];

function Feature({ n, title, lines, img, alt, phone, flip }: { n?: number; title: string; lines: string[]; img: string; alt: string; phone?: boolean; flip?: boolean }) {
  const { vt } = useTheme();
  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: flip ? '3fr 2fr' : '2fr 3fr' }, gap: { xs: 3, md: 8 }, alignItems: 'center' }}>
      <Box sx={{ order: { md: flip ? 2 : 1 } }}>
        {n && <Typography aria-hidden sx={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: { xs: '4.5rem', md: '6rem' }, color: vt.tangerine, letterSpacing: '-0.04em', lineHeight: 0.8, mb: 2 }}>{n}</Typography>}
        <Typography component="h2" sx={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: { xs: '2rem', md: '2.75rem' }, letterSpacing: '-0.03em', lineHeight: 0.95, mb: 2.5 }}>{title}</Typography>
        {lines.map((t) => <Typography key={t} sx={{ color: vt.text2, fontSize: { xs: '1.0625rem', md: '1.1875rem' }, mb: 1 }}>{t}</Typography>)}
      </Box>
      <Box sx={{ order: { md: flip ? 1 : 2 }, display: 'flex', justifyContent: 'center' }}>
        <Box sx={{ borderRadius: `${vt.radius}px`, overflow: 'hidden', bgcolor: vt.surface, boxShadow: vt.shadowPop, width: phone ? 320 : '100%', maxWidth: '100%' }}>
          <img src={img} alt={alt} style={{ display: 'block', width: '100%' }} />
        </Box>
      </Box>
    </Box>
  );
}
