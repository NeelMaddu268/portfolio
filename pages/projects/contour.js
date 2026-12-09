import Seo from '@/components/Seo';
import CaseStudyLayout from '@/components/CaseStudyLayout';
import { CaseHero, CaseStats, Media, NextLink } from '@/components/CaseStudy';

const DESCRIPTION =
  "An iOS app built to help blind and low-vision users find buttons on appliances they've never seen. I co-led the 20+ person Georgia Tech iOS Club team that built it in Fall 2026.";

export default function Contour() {
  return (
    <>
      <Seo title="Contour | Neel Maddu" description={DESCRIPTION} />

      <CaseStudyLayout backHref="/#project-contour">
        <CaseHero
          title="Contour"
          sub={DESCRIPTION}
          facts={[
            { label: 'Role', value: 'Tech Lead, Aug – Dec 2026' },
            { label: 'Team', value: 'GT iOS Club, 20+' },
            { label: 'When', value: 'Fall 2026' },
            { label: 'Status', value: 'Shown at Demo Day, Dec 2, 2026' },
          ]}
          links={[{ label: 'GitHub', href: 'https://github.com/gtiosclub/contour' }]}
        />

        <CaseStats
          items={[
            { value: '20+', caption: 'developers on the team' },
            { value: '12', caption: 'parallel build lanes' },
            { value: '850+', caption: 'tests passing in CI' },
          ]}
        />

        <Media
          items={[
            { src: '/projects/contour/tracking.jpg', width: 402, height: 874, cap: 'Tracking a finger to the START button' },
          ]}
          caption="Early design mockup"
        />

        <h2>The problem with flat panels</h2>
        <p>
          Microwaves, thermostats, and washing machines increasingly use flat touch panels with no tactile cues. Common workarounds, like sticking on bump dots or having someone label the panel, need setup ahead of time. Contour is built to read an unfamiliar panel cold, on the phone, with no setup. The team built and tested it on microwaves.
        </p>

        <h2>How it works</h2>
        <p>
          Scan the panel with the camera, then say the button you want, pick it from a list, or type it. Contour finds the panel, its buttons and their labels, tracks your fingertip, and steers it to the target with sounds, short spoken cues and haptics, then confirms when you are on it. You can also say a cook time, like &quot;a minute and a half&quot;, and it walks you through each key in order (1, 3, 0, then Start), moving on when you say &quot;next&quot;.
        </p>
        <ul>
          <li>Surface understanding turns a camera frame into a map of the panel outline, button locations, and labels, using Vision rectangle detection and text recognition. A keypad reader fits the digits it can read to a keypad grid, places all ten digit keys, then looks for Start next to the keypad.</li>
          <li>Tracking follows the panel and your fingertip frame by frame, combining ARKit world tracking, OpenCV feature matching, and Vision hand-pose detection.</li>
          <li>Feedback uses haptics, earcons, and recorded voice lines to steer your finger and announce success or lost tracking.</li>
          <li>Speech recognition, scanning, and tracking run on the phone. The build also has an optional cloud planner (OpenAI, behind a Firebase function) for open-ended requests the phone can&apos;t plan. It receives only the spoken request and the button labels, never images, and it wasn&apos;t part of the live demo.</li>
        </ul>

        <h2>Building it in parallel</h2>
        <p>
          A teammate&apos;s starting scaffold split the app into six Swift packages plus an iOS app and a macOS test harness. Every package depends only on the shared ContourCore contract, with one agreed exception (OpenCV in Tracking), and a CI script enforces that rule. A mocks package gives predictable fakes for every stage. I reorganized it for 3 sub-teams and 12 lanes and fixed the isolation rule so every lane&apos;s tests could use the shared mocks, so each lane could build and test without waiting on the others.
        </p>

        <h2>My role</h2>
        <ul>
          <li>Co-led the full team with one other Tech Lead, and co-led the Surface Understanding sub-team.</li>
          <li>Restructured the repo for 3 sub-teams and 12 parallel lanes. Helped maintain CI: moved everything to Xcode 27 and iOS 27, and added 14 of the 22 app test suites CI runs.</li>
          <li>Wired the panel detector, button detector, and label reader into the live scan, and built the keypad reader.</li>
          <li>Built the voice request flow, on teammates&apos; speech setup and button matcher, and multi-step cook times.</li>
          <li>Connected the app to the optional cloud planner with Firebase App Check, on top of a teammate&apos;s planner framework.</li>
          <li>Assembled the Demo Day build, merging teammates&apos; interface, tracking, and guidance work, and tuned guidance from tests on the Demo Day microwave. Built a debug recorder for pulling guidance traces off the phone.</li>
          <li>Wrote 111 of the 229 non-merge commits on main from October 5 on.</li>
        </ul>

        <h2>Demo Day</h2>
        <p>
          The Demo Day build came together on November 30 and was tested that night on the Demo Day microwave, including a spoken cook time. Teammates and I kept tuning tracking and guidance until the night before Demo Day, and the team showed it at the iOS Club&apos;s Demo Day on December 2, 2026.
        </p>

        <NextLink href="/projects/hidden-quakes" title="Hidden Quakes" />
      </CaseStudyLayout>
    </>
  );
}
