import { Hero } from "@/components/hero";

import { InfiniteMovingCardsDemo } from "@/components/infinite-cards";
import { ToncoinInfo } from "@/components/comp/about";
import { DecentralizedFinance } from "@/components/comp/service";
import { FeatureCard } from "@/components/comp/cards";
import { AccordionDemo } from "@/components/faq";
import Last from "@/components/last";

export default function Home() {
  return (
    <div>
      <Hero />
      <ToncoinInfo />
      <DecentralizedFinance />
      <div className="flex flex-col items-center justify-center p-3 text-center">
        <h2 className="text-4xl m-6 md:text-5xl font-bold text-balance">
          Testimonials
        </h2>
        <p className=" text-lg text-balance">This is what our clients says</p>
      </div>
      <InfiniteMovingCardsDemo />

      <div className="flex flex-col items-center justify-center p-3 text-center">
        <h2 className="text-4xl m-6 md:text-5xl font-bold text-balance">
          Our Team, We Work Together
        </h2>
        <p className=" text-lg text-balance">
          We Work Together To Provide Our Best Possible
        </p>
      </div>

      <div className="flex flex-col gap-8 w-full items-center">
        <FeatureCard
          version="Senior Advocate"
          title="Sri Narayan Das"
          description="MBA, LLB"
          buttonText="Read more"
          imageSrc="/vercel.svg"
          imageAlt="IMAGE OF THE ADVOCATE"
          bgColorClass="bg-blue-00"
          link1Text="Documents"
          link1Href="#"
          link2Text="Information"
          link2Href="#"
        />

        <FeatureCard
          version="Senior Advocate"
          title="Sri Basanta Kumar Sabat"
          description="MA, LLB"
          buttonText="Read more"
          imageSrc="/vercel.svg"
          imageAlt="IMAGE OF THE ADVOCATE"
          bgColorClass="bg-gradient-purple"
          link1Text="Documents"
          link1Href="#"
          link2Text="Information"
          link2Href="#"
        />
      </div>

      <AccordionDemo />

      <Last />
    </div>
  );
}
