import { AiProcess } from "@/components/sections/ai-process";
import { Blog } from "@/components/sections/blog";
import { Cases } from "@/components/sections/cases";
import { Companies } from "@/components/sections/companies";
import { Contact } from "@/components/sections/contact";
import { ExpertiseStack } from "@/components/sections/expertise-stack";
import { Footer } from "@/components/sections/footer";
import { Hero } from "@/components/sections/hero";
import { Impact } from "@/components/sections/impact";
import { Journey } from "@/components/sections/journey";
import { Metrics } from "@/components/sections/metrics";
import { Process } from "@/components/sections/process";
import { Stack } from "@/components/sections/stack";
import { Testimonials } from "@/components/sections/testimonials";
import { homePosts, totalPosts } from "@/lib/blog/home-posts";

export default function Home() {
  return (
    <main id="conteudo">
      <Hero />
      <Companies />
      <Impact />
      <Metrics />
      <Cases />
      <Process />
      <ExpertiseStack />
      <Journey />
      <Stack />
      <Testimonials />
      <Blog latest={homePosts} total={totalPosts} />
      <AiProcess />
      <Contact />
      <Footer />
    </main>
  );
}
