"use client"
import React, { useState, useEffect, useMemo, useRef } from "react";
import { motion } from "motion/react";
import Image from "next/image";

interface MasonryItem {
  id: string | number;
  height: number;
  image: string;
}

interface GridItem extends MasonryItem {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface MasonryProps {
  data: MasonryItem[];
}

function Masonry({ data }: MasonryProps) {
  const [columns, setColumns] = useState<number>(2);
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState<number>(0);

  // One listener for both the column count and the measured width; these used to
  // be two separate resize handlers doing the same work.
  useEffect(() => {
    const handleResize = () => {
      if (window.matchMedia("(min-width: 1500px)").matches) {
        setColumns(5);
      } else if (window.matchMedia("(min-width: 1000px)").matches) {
        setColumns(4);
      } else if (window.matchMedia("(min-width: 600px)").matches) {
        setColumns(3);
      } else {
        setColumns(1); // Mobile devices
      }
      if (ref.current) {
        setWidth(ref.current.offsetWidth);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const [heights, gridItems] = useMemo<[number[], GridItem[]]>(() => {
    const heights = new Array(columns).fill(0);
    const gridItems = data.map((child) => {
      const column = heights.indexOf(Math.min(...heights));
      const x = (width / columns) * column;
      const y = (heights[column] += child.height / 2) - child.height / 2;
      return {
        ...child,
        x,
        y,
        width: width / columns,
        height: child.height / 2,
      };
    });
    return [heights, gridItems];
  }, [columns, data, width]);

  // Until the container has been measured, every tile would be positioned at
  // x:0 with width:0. Render the bare measuring container instead so the first
  // paint isn't a stack of collapsed tiles.
  if (width === 0) {
    return <div ref={ref} className="relative w-full" />;
  }

  return (
    <div
      ref={ref}
      className="relative w-full h-full"
      style={{ height: Math.max(...heights) }}
    >
      {gridItems.map((item) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, scale: 0.9, x: item.x, y: item.y }}
          animate={{ opacity: 1, scale: 1, x: item.x, y: item.y }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="absolute p-[15px]"
          style={{ width: item.width, height: item.height }}
        >
          <div className="relative w-full h-full overflow-hidden rounded-[4px] bg-white shadow-[0px_10px_50px_-10px_rgba(0,0,0,0.2)] transition duration-300 ease hover:scale-110">
            <Image
              src={item.image}
              alt=""
              fill
              // Mirrors the matchMedia breakpoints above.
              sizes="(min-width: 1500px) 20vw, (min-width: 1000px) 25vw, (min-width: 600px) 33vw, 100vw"
              className="object-cover object-center"
            />
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default Masonry;
