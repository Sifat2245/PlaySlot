import Link from "next/link";
import Image from "next/image";

export default function Brand() {
  return (
    <Link className="brand" href="/">
      <Image src="/icons/football.svg" alt="" width={44} height={44} />
      PlaySlot
    </Link>
  );
}
