import Link from "next/link";

const Header = () => {
  return (
<div style={{display:'flex', gap:'50px'}}>
      <Link href="/sunday">
        <div>Sunday</div>
      </Link>
      <Link href="/monday">
        <div>Monday</div>
      </Link>
      <Link href="/collage/mpc">
        <div>MPC</div>
      </Link>
      <Link href="/collage/bpc">
        <div>BPC</div>
      </Link>
    </div>
  );
};

export default Header;
