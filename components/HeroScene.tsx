"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { PawIcon } from "@/lib/icons";
import { EASE, Float, Spin3D, Tilt3D, ZoomIn } from "./Motion";

type HeroSceneProps = { src: string; alt: string };

export function HeroScene({ src, alt }: HeroSceneProps) {
  return (
    <div className="relative min-h-[290px] sm:min-h-[390px] lg:min-h-[450px] xl:min-h-[500px]">
      <Tilt3D rotate={4} shift={8} className="absolute inset-0">
        <motion.div
          initial={{ opacity: 0, rotateY: 22, x: 60, scale: 0.96 }}
          animate={{ opacity: 1, rotateY: 0, x: 0, scale: 1 }}
          transition={{ duration: 1.4, ease: EASE }}
          className="absolute inset-0 origin-right overflow-hidden rounded-[22px] shadow-[0_30px_60px_-30px_rgba(11,60,50,0.55)] sm:rounded-[28px]"
        >
          <ZoomIn className="relative size-full origin-top">
            <Image src={src} alt={alt} fill priority unoptimized sizes="(min-width: 1024px) 70vw, 100vw" className="object-cover object-[60%_65%]" />
          </ZoomIn>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 1.6, ease: EASE }} style={{ z: 80 }} className="absolute right-4 -top-6 sm:right-6 sm:-top-8">
          <Float amount={8} duration={4.5}>
            <Spin3D duration={6}>
              <span className="grid size-[58px] place-items-center rounded-full bg-white text-[#ff7a00] shadow-[0_18px_30px_-12px_rgba(11,60,50,0.55)] ring-4 ring-[#ff7a00]/25 transition duration-300 hover:scale-110 hover:bg-[#ff7a00] hover:text-white sm:size-[72px]">
                <PawIcon size={34} />
              </span>
            </Spin3D>
          </Float>
        </motion.div>
      </Tilt3D>
    </div>
  );
}
