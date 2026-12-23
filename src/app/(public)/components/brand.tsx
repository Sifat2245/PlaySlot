import Image from "next/image";
export default function Brand() {
  return (
    <a className="brand" href="#home">
      <Image src="/icons/football.svg" alt="" width={44} height={44} />
      PlaySlot
    </a>
  );
}
