import Image from "next/image";
import emblem from "../../public/brand/emblem.png";
import wordmark from "../../public/brand/wordmark.png";

export default function Logo() {
  return (
    <span className="logo">
      <Image src={emblem} alt="" className="logo-emblem" sizes="60px" priority />
      <Image src={wordmark} alt="Akithya Technologies" className="logo-wordmark" sizes="230px" priority />
    </span>
  );
}
