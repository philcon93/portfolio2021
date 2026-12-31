import { PaintingLoader } from "@/components/painting/painting-loader";
import { Intro, PageWrapper } from "@/components/page";

export default function Home() {
  return (
    <>
      <PaintingLoader />
      <PageWrapper narrow>
        <Intro title="Goat Thoughts." />
        <p className="mb-5">
          Hey there, my name is Phil, I&apos;m a full-stack senior software engineer. I work on UIs
          (react), servers/APIs (node/bun), apps (react native), and 3D experiences (three.js).
        </p>
        <p>
          I have been working as a software engineer for over 10 years, in eCommerce, Brand
          Automation, and Financial Planning industries, with a high degree of focus on design
          systems, accessibility, user experience, and scaling products.
        </p>
      </PageWrapper>
    </>
  );
}
