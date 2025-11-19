import React from "react";
import HeroSlider from "../HeroSlider";
import { useLoaderData } from "react-router";
import ServiceCard from "../ServiceCard ";
import WinterTips from "../winterTips ";
import MeetOurVets from "../MeetOurVets ";
import WhyWinterCare from "../WhyWinterCare ";

const Home = () => {
  const allServices = useLoaderData();
  // console.log(data);

  
  return (
    <div>
      <HeroSlider></HeroSlider>

      <section className="grid px-5 mx-auto gap-5 md:grid-cols-12">
        <aside className="col-span-3 ml-8 md:ml-0 h-fit md:sticky top-5 top mx-auto">
          <WinterTips></WinterTips>
        </aside>
        <section className="col-span-6">
          <div className=" grid grid-cols-1  lg:grid-cols-2 my-20 gap-5">
            {allServices.map((service) => (
              <ServiceCard
                key={service.serviceId}
                service={service}
              ></ServiceCard>
            ))}
          </div>
        </section>

        <aside className="col-span-3 my-5 md:ml-0 ml-10 w-full h-fit md:sticky top-5">
          <MeetOurVets></MeetOurVets>
        </aside>
      </section>
      <WhyWinterCare></WhyWinterCare>
    </div>
  );
};

export default Home;
