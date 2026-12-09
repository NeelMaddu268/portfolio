import Seo from '@/components/Seo';
import CaseStudyLayout from '@/components/CaseStudyLayout';
import { CaseHero, NextLink } from '@/components/CaseStudy';

const DESCRIPTION =
  "An iPhone app that guides a blind person's hand to an object on a table. Say \"find my keys\" and Reach finds them, pins them in 3D, and steers your hand with sound and short spoken cues. Built with two teammates at Hacklanta '26.";

export default function Reach() {
  return (
    <>
      <Seo title="Reach | Neel Maddu" description={DESCRIPTION} />

      <CaseStudyLayout backHref="/#project-reach">
        <CaseHero
          title="Reach"
          sub={DESCRIPTION}
          facts={[
            { label: 'Event', value: "Hacklanta '26, Oct 2026" },
            { label: 'Team', value: '3 people' },
            { label: 'Built with', value: 'Swift, ARKit, Vision, Gemini, ElevenLabs, Claude Code' },
          ]}
          links={[{ label: 'GitHub', href: 'https://github.com/NeelMaddu268/reach' }]}
        />

        <h2>How it works</h2>
        <p>
          You wear the iPhone on a chest mount, with earbuds in, and say what you&apos;re looking for.
        </p>
        <ul>
          <li>Finding: Reach sends a camera frame and your request to Google&apos;s Gemini API, which returns a box around the object. It can also scan the whole table and list what&apos;s on it.</li>
          <li>Pinning: ARKit pins that box to the table in 3D, so it stays put when the phone moves.</li>
          <li>Hand tracking: Vision finds your index fingertip, and LiDAR depth places it in 3D, including its height above the object.</li>
          <li>Guidance: pings that speed up and rise in pitch as your hand closes in, plus a short spoken direction about every 1.5 seconds, like &quot;Farther and right.&quot; Reach says &quot;Got them&quot; once your fingertip is on the object, using LiDAR depth to tell touching from hovering.</li>
          <li>Finding objects (Gemini) and the voice (ElevenLabs) are cloud services. Hand tracking, depth, AR tracking, and text recognition run on the phone.</li>
        </ul>

        <h2>What I built</h2>
        <ul>
          <li>The app&apos;s foundation and per-frame pipeline: camera, fingertip tracking, and the first loop from a spoken request to Gemini to guidance.</li>
          <li>Pinning found objects in 3D with ARKit, replacing a 2D tracker that drifted whenever the phone moved, and placing the fingertip with LiDAR depth.</li>
          <li>The Gemini object finder and the table scan.</li>
          <li>The guidance state machine, including the careful-guidance lock that decides when your finger is really on the object.</li>
          <li>Obstacle warnings, &quot;where did I leave my keys?&quot;, an automatic flashlight, a fallback for network failures, and following objects that get moved.</li>
          <li>Scripts to build and install on a paired iPhone and to pre-generate the ElevenLabs voice clips.</li>
        </ul>
        <p>
          My teammates built the interface, the current sounds and spoken coaching, Siri shortcuts, Spanish mode, and readers for labels, money, and medication.
        </p>

        <h2>After the hackathon</h2>
        <p>
          In November the team came back to it. My part was reliability: falling back to a second Gemini model when the first is busy, making a stopped or replaced search stay quiet instead of talking over the new one, and fixing how objects are re-pinned during careful guidance.
        </p>

        <NextLink href="/projects/multimodal-search" title="Multimodal AI Search" />
      </CaseStudyLayout>
    </>
  );
}
