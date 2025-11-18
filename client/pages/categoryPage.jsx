import { useState } from "react";
import CategoryList from "../components/CategoryList";
import CategoryForm from "../components/categoryForm";

const CategoryPages = () => {
  const [selected, setSelected] = useState(null);
  const [refresh, setRefresh] = useState(0);

  const handleSuccess = () => {
    setSelected(null);
    setRefresh((prev) => prev + 1);
  };
  return (
    <div className="container py-4">
      <h2 className="mb-4">Management Category</h2>
      <CategoryForm category={selected} onSuccess={handleSuccess} />
      <CategoryList key={refresh} onEdit={setSelected} />
    </div>
  );
};
export default CategoryPages;
