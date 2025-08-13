import LaptopDiscount from "./LaptopDiscount";

export default function Layout({ children }) {
  return (
    <div>
      <LaptopDiscount />
      {children}
    </div>
  );
}
