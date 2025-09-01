import { card, apple } from "./assets/index";

export default function App() {
  return (
    <div s>
      <h1 className="text-3xl font-bold underline bg-primary text-light">
        Hello world!
      </h1>

      <img src={card} alt="" />
      <img src={apple} alt="" />

      <p>
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Repudiandae
        illum asperiores suscipit alias harum quasi id facilis dolores nam velit
        ad ipsa voluptatum, dolore temporibus hic earum magnam iste quia!
      </p>
    </div>
  );
}
