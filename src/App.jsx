import { card, apple } from "./assets/index";

export default function App() {
  return (
    <div s>
      <h1 className="text-3xl font-bold underline bg-primary text-light">
        Hello world!
      </h1>

      <img src={card} alt="" />
      <img src={apple} alt="" />
    </div>
  );
}
