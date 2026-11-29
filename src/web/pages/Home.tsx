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
            <Lineup />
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

        <Box sx={{ mb: gap }}>
          <Typography component="h2" sx={h2}>How it works</Typography>
          <Box component="ol" sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr 1fr' }, gap: { xs: 5, md: 6 }, listStyle: 'none', p: 0, m: 0 }}>
            {STEPS.map((step, i) => (
              <Box component="li" key={step.title}>
                <Typography aria-hidden sx={{ ...display, fontSize: { xs: '5rem', md: '7rem' }, color: vt.tangerine, lineHeight: 0.8, mb: 2 }}>{i + 1}</Typography>
                <Typography component="h3" sx={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: '1.5rem', letterSpacing: '-0.02em', mb: 1 }}>{step.title}</Typography>
                <Typography sx={{ color: vt.text2, fontSize: '1.0625rem' }}>{step.text}</Typography>
              </Box>
            ))}
          </Box>
        </Box>

        <Stack spacing={gap} sx={{ mb: gap }}>
          <Feature
            title="Two buttons on their phone"
            lines={['Each ask opens a page with the date, the place, what to bring and who to find.', 'People tap Accept or Decline. They never make an account.']}
            img="/screens/volunteer.png" alt="A volunteer's page on a phone, with a request and the Accept and Decline buttons" phone
          />
          <Feature
            title="Your roster, your way"
            lines={['Call them members, volunteers or participants. Track the details that matter to you.', 'Turn on renewals and dues if you have them, and run a report of who is due.']}
            img="/screens/roster.png" alt="The people list for a coaches association, with each member's category" flip
          />
          <Feature
            title="Every role has a history"
            lines={['See who holds each position, whose term ends soon and which seats are empty.', 'When someone steps down, the next person inherits the notes and the open work.']}
            img="/screens/roles.png" alt="The Roles screen: a vacant committee lead, two terms ending soon and four filled positions"
          />
        </Stack>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '4fr 7fr' }, gap: { xs: 3, md: 8 }, mb: gap }}>
          <Typography component="h2" sx={{ ...h2, mb: 0 }}>Questions</Typography>
          <Stack spacing={3.5}>
            {QUESTIONS.map((q) => (
              <Box key={q.q}>
                <Typography component="h3" sx={{ fontWeight: 600, fontSize: '1.1875rem', mb: 0.5 }}>{q.q}</Typography>
                {q.a.map((t) => <Typography key={t} sx={{ color: vt.text2, fontSize: '1.0625rem' }}>{t}</Typography>)}
              </Box>
            ))}
          </Stack>
        </Box>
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
            {!BROWSER_DEMO && <Button size="small" onClick={signedIn ? enter : signIn} sx={{ color: vt.onInk }}>{signedIn ? enterLabel : 'Sign in'}</Button>}
          </Stack>
        </Container>
      </Box>
    </Box>
  );
}

// Sample people, in the order the ask goes out: never asked first, then the longest wait.
const LINEUP = [
  { name: 'Marcus Webb', wait: 'Never asked', days: 100 },
  { name: 'Theo Grant', wait: 'Never asked', days: 92 },
  { name: 'Amara Okafor', wait: '79 days since an ask', days: 79 },
  { name: 'Priya Shah', wait: '30 days since an ask', days: 30 },
  { name: 'Luis Romero', wait: 'Asked this week', days: 6 },
];

/** The hero graphic: who gets asked next, drawn as a lineup sorted by wait. */
function Lineup() {
  const { vt } = useTheme();
  return (
    <Box component="ol" aria-label="Who gets asked next, longest wait first" sx={{ listStyle: 'none', p: 0, m: 0 }}>
      {LINEUP.map((p, i) => {
        const first = i === 0;
        return (
          <Box component="li" key={p.name} sx={{ mb: 2.25 }}>
            <Stack direction="row" sx={{ alignItems: 'baseline', justifyContent: 'space-between', mb: 0.75 }}>
              <Typography sx={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: first ? '1.375rem' : '1.0625rem', color: first ? vt.lime : vt.onInk, letterSpacing: '-0.01em' }}>{p.name}</Typography>
              <Typography sx={{ fontSize: '0.875rem', color: first ? vt.lime : vt.onInk2 }}>{first ? 'Ask first' : p.wait}</Typography>
            </Stack>
            <Box sx={{ height: first ? 14 : 8, borderRadius: 999, bgcolor: 'rgba(255,255,255,0.08)' }}>
              <Box sx={{ height: '100%', width: `${p.days}%`, borderRadius: 999, bgcolor: first ? vt.lime : i < 2 ? vt.tangerine : vt.onInk2 }} />
            </Box>
          </Box>
        );
      })}
    </Box>
  );
}

const STEPS = [
  { title: 'Bring your list', text: `Upload a spreadsheet or your old system's export. ${BRAND.name} recognizes the usual columns.` },
  { title: 'Give everyone a first task', text: 'Each person nobody has asked yet gets a suggested first task. You approve it before it goes out.' },
  { title: 'Put people to work', text: `Write a task, and ${BRAND.name} emails the people who fit. Whoever has waited longest goes first.` },
];

const QUESTIONS = [
  { q: 'What does it cost?', a: ["It's free, with unlimited members. Request access and we'll set you up."] },
  { q: 'Who is it for?', a: ['Associations, clubs, nonprofits and community groups whose members are adults.'] },
  { q: 'Do our members need to pay dues?', a: ['No. Renewals and dues are off until you turn them on.'] },
  { q: 'What happens when a board member steps down?', a: ['Their role keeps its responsibilities, handoff notes and open tasks. The next person sees what they inherit.'] },
  { q: 'Can people apply to join?', a: ['Yes. Turn on your application page, share the link and accept each applicant.'] },
  { q: 'Can we move from another system?', a: [`Yes. Export a CSV from your current software and import it. ${BRAND.name} recognizes common column names.`] },
  { q: 'Do members need an account?', a: ['No. Each person gets email from you and answers from any phone.'] },
  { q: 'Can we take our data with us?', a: ['Yes. Export your roster and tasks whenever you want.'] },
];

function Feature({ title, lines, img, alt, phone, flip }: { title: string; lines: string[]; img: string; alt: string; phone?: boolean; flip?: boolean }) {
  const { vt } = useTheme();
  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '2fr 3fr' }, gap: { xs: 3, md: 8 }, alignItems: 'center' }}>
      <Box sx={{ order: { md: flip ? 2 : 1 } }}>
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
