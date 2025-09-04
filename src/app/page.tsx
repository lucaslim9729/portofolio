import type { FC } from "react";
import Home from "@/features/Home";

export const metadata = {
  title: "Lucas Lim",
  description:
    "Lucas Lim is a Senior Full-Stack developer specializes in building (and sometimes designing) amazing and new digital experiences.",
};

const Homepage: FC = () => {
  return <Home />;
};

export default Homepage;
