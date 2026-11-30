import { useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Container, Link, Stack, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { Wordmark } from '../Wordmark';
import { SiteFooter } from '../SiteFooter';
import { FONT_DISPLAY } from '../theme';
import { BRAND } from '../../shared/brand';

// The privacy policy and the terms. Each statement here describes what the
// code does today. When that changes, such as turning on a model for imports
// or adding a service that handles people's data, change the page in the same
// pull request and move its date.
const UPDATED = 'Nov. 30, 2026';

interface Part { heading: string; text?: string[]; list?: string[] }

const PRIVACY: Part[] = [
  {
    heading: 'Who we are',
    text: [
      `${BRAND.name} is run by Vloora. Write to ${BRAND.contact} with any question about this page or your information.`,
      `Organizations use ${BRAND.name} to keep a list of their people and to ask them to help. Each organization decides what it keeps about its people. We store that information for the organization and use it only to run the service.`,
    ],
  },
  {
    heading: 'What we keep',
    list: [
      'About a person who signs in: their email address, and the organizations they help run.',
      'About an organization: its name, its website if it gives one, about how many people it has, and what it used before.',
      "About each person on an organization's list: their name, their email or phone, and whatever else the organization records, such as skills, availability, membership dates and the date dues were paid.",
      'About the work: the tasks an organization creates, who was asked, how each person answered, and the hours they gave.',
      'About applications: the name, email, phone and note a person enters on an organization\'s join page.',
      'About email: which messages we sent for an organization, to whom, and whether they went out.',
    ],
  },
  {
    heading: 'What we do not do',
    list: [
      'We do not sell or rent information, and we show no ads.',
      'We do not take payments or store card or bank details. Dues are paid outside the service.',
      'We do not use tracking or advertising cookies. The one cookie we set keeps you signed in.',
      'We do not send your information to an AI model.',
    ],
  },
  {
    heading: 'Who else handles it',
    text: ['Two companies process information for us so the service can run.'],
    list: [
      'Cloudflare hosts the service and its database. It sees the internet address of each visitor, which we also use to limit repeated sign-in attempts.',
      'Resend delivers the email an organization sends: the recipient\'s address and the message.',
    ],
  },
  {
    heading: 'If an organization has you on its list',
    text: [
      'The organization added you, or you applied through its join page. Every email it sends through us has a link to stop further email. The page your link opens also lets you pause or stop requests.',
      `To see, correct or remove what an organization keeps about you, ask the organization. If it does not answer, write to ${BRAND.contact} and we will pass your request on or act on it.`,
      'Other people on the list cannot see your name or details. Only the people who run the organization can.',
    ],
  },
  {
    heading: 'How long we keep it',
    text: [
      'We keep an organization\'s information until the organization removes it. An admin can export the list and the tasks at any time, remove any person, or delete the whole organization. Deleting an organization deletes its people, tasks, answers, applications and email records.',
      'Sign-in codes expire within minutes, and we store them only in scrambled form.',
    ],
  },
  {
    heading: 'Adults only',
    text: [`${BRAND.name} is for organizations whose people are 18 or older. Each organization confirms this when it signs up, and each applicant confirms it on the join page.`],
  },
  {
    heading: 'Changes',
    text: ['When what we collect or who handles it changes, we update this page and its date. If the change is significant, we email the admins of each organization first.'],
  },
];

const TERMS: Part[] = [
  {
    heading: 'The service',
    text: [
      `${BRAND.name} is free software from Vloora for organizations that depend on their people. These terms apply to anyone who signs in or runs an organization on it.`,
      'We review each new organization before it can send email. We can decline an organization.',
    ],
  },
  {
    heading: 'Your information is yours',
    text: ['An organization owns what it puts into the service. It can export its list and tasks at any time and can delete the organization. Our privacy policy says what we keep and who handles it.'],
  },
  {
    heading: 'What you agree to',
    list: [
      'Add only people who are 18 or older.',
      'Email only people who agreed to hear from your organization.',
      'Send only messages about your organization and its work. No advertising for others, and nothing unlawful, abusive or deceptive.',
      'Keep your sign-in to yourself, and give admin access only to people your organization trusts.',
      'Do not try to break the service, get into another organization\'s information, or get around its limits.',
    ],
  },
  {
    heading: 'Limits',
    text: ['Each organization can send a set number of emails a day. We can change limits to keep the service working for everyone.'],
  },
  {
    heading: 'Ending use',
    text: [
      'You can stop at any time. An admin can export the organization\'s information and delete the organization from Settings.',
      'We can suspend or close an organization that breaks these terms. Unless the law or the safety of other people prevents it, we tell the admins first and give them time to export.',
    ],
  },
  {
    heading: 'No guarantee',
    text: [
      'The service is free and provided as it is. We work to keep it running and correct, but we do not promise it will always be available or free of errors. Keep your own copy of anything you cannot afford to lose.',
      'As far as the law allows, Vloora is not liable for losses that come from using the service or from being unable to use it.',
    ],
  },
  {
    heading: 'Changes',
    text: [`We may change these terms. When we do, we update this page and its date, and we email the admins of each organization about significant changes. Questions go to ${BRAND.contact}.`],
  },
];

function Doc({ title, parts }: { title: string; parts: Part[] }) {
  const { vt } = useTheme();
  useEffect(() => {
    document.title = `${title} | ${BRAND.name}`;
    window.scrollTo(0, 0);
    return () => { document.title = `${BRAND.name}: ${BRAND.tagline}`; };
  }, [title]);
  const body = { color: vt.text2, fontSize: '1.0625rem', fontWeight: 500, lineHeight: 1.6 };
  return (
    <Box sx={{ bgcolor: vt.bg, color: vt.text, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ bgcolor: vt.ink, color: vt.onInk }}>
        <Container maxWidth="lg" component="header" sx={{ py: 2.5 }}>
          <Box component={RouterLink} to="/" aria-label={`${BRAND.name} home`} sx={{ color: vt.lime, display: 'inline-flex' }}><Wordmark height={26} /></Box>
        </Container>
      </Box>
      <Container maxWidth="md" component="main" sx={{ py: { xs: 7, md: 10 }, flex: 1 }}>
        <Typography component="h1" sx={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: { xs: '2.75rem', md: '4rem' }, letterSpacing: '-0.04em', lineHeight: 0.95, mb: 1.5 }}>{title}</Typography>
        <Typography sx={{ ...body, mb: 6 }}>Updated {UPDATED}</Typography>
        <Stack spacing={5} sx={{ maxWidth: 680 }}>
          {parts.map((p) => (
            <Box key={p.heading} component="section">
              <Typography component="h2" sx={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: '1.5rem', letterSpacing: '-0.02em', mb: 1.5 }}>{p.heading}</Typography>
              {p.text?.map((t) => <Typography key={t} sx={{ ...body, mb: 1.5 }}>{t}</Typography>)}
              {p.list && (
                <Box component="ul" sx={{ pl: 3, m: 0, '& li': { ...body, mb: 1 } }}>
                  {p.list.map((t) => <li key={t}>{t}</li>)}
                </Box>
              )}
            </Box>
          ))}
        </Stack>
        <Typography sx={{ ...body, mt: 6 }}>
          See also the <Link component={RouterLink} to={title === 'Privacy' ? '/terms' : '/privacy'}>{title === 'Privacy' ? 'terms' : 'privacy policy'}</Link>.
        </Typography>
      </Container>
      <SiteFooter />
    </Box>
  );
}

export const Privacy = () => <Doc title="Privacy" parts={PRIVACY} />;
export const Terms = () => <Doc title="Terms" parts={TERMS} />;
