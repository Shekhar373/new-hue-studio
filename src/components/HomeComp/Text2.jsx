import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { SplitText } from 'gsap/all';
import React from 'react'

const Text2 = () => {

  gsap.registerPlugin(SplitText)

  useGSAP(() => {
    let split = SplitText.create(".text-2 h1", {
      type: "lines",
      mask: "lines",
      autoSplit: true,
      onSplit: (split) => {
        return gsap.from(split.lines, {
          opacity: 0,
          yPercent: 120,
          ease: "power",
          stagger: {
            amount: 0.8,
          },

          scrollTrigger: {
            trigger: ".text-2",
            // markers: true,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        });
      },
      onComplete: () => split.revert(),
    });
  });

  return (
    <div className='text-2 lg:h-screen h-[40vh] md:h-[30vh] mt-[10vh] lg:mt-[30vh] flex flex-col gap-5 w-full bg-[#EBEAE4] text-black'>
      <div className='text-3xl lg:text-[5vw] p-5 lg:p-10 lg:pr-[20vw]'>
        <h1 className='lg:leading-[5.5vw]'>We design brands that <br /> matter and build products that last</h1>
      </div>
      <div className='text-md md:text-xl lg:text-sm px-5 lg:px-10 flex justify-end'>
        <h1 className='lg:w-[30vw]'>We approach every project with a balance of creativity and strategy. By understanding the brand at its core, we create design solutions that are thoughtful, cohesive, and built to make a lasting impression.</h1>
      </div>
    </div>
  )
}

export default Text2
