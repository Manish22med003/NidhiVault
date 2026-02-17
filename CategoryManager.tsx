import { useState } from 'react';
import { Plus, Edit, Trash2, FolderOpen, FolderTree } from 'lucide-react';
import { Category, Subcategory } from '../types';
import { toast } from 'sonner';

interface CategoryManagerProps {
  categories: Category[];
  subcategories: Subcategory[];
  onAddCategory: (category: Omit<Category, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onUpdateCategory: (id: string, updates: Partial<Category>) => void;
  onDeleteCategory: (id: string) => void;
  onAddSubcategory: (subcategory: Omit<Subcategory, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onUpdateSubcategory: (id: string, updates: Partial<Subcategory>) => void;
  onDeleteSubcategory: (id: string) => void;
}

export const CategoryManager = ({
  categories,
  subcategories,
  onAddCategory,
  onUpdateCategory,
  onDeleteCategory,
  onAddSubcategory,
  onUpdateSubcategory,
  onDeleteSubcategory,
}: CategoryManagerProps) => {
  const [isCategoryFormOpen, setIsCategoryFormOpen] = useState(false);
  const [isSubcategoryFormOpen, setIsSubcategoryFormOpen] = useState(false);
  const [editingCategoryId, setEditingCategoryId] = useState<string | null>(null);
  const [editingSubcategoryId, setEditingSubcategoryId] = useState<string | null>(null);
  
  const [categoryForm, setCategoryForm] = useState({
    name: '',
    type: 'Expense' as 'Income' | 'Expense',
  });

  const [subcategoryForm, setSubcategoryForm] = useState({
    name: '',
    parentCategoryId: '',
  });

  const handleCategorySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingCategoryId) {
      onUpdateCategory(editingCategoryId, categoryForm);
      toast.success('Category updated successfully');
      setEditingCategoryId(null);
    } else {
      onAddCategory(categoryForm);
      toast.success('Category added successfully');
    }
    resetCategoryForm();
  };

  const handleSubcategorySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingSubcategoryId) {
      onUpdateSubcategory(editingSubcategoryId, subcategoryForm);
      toast.success('Subcategory updated successfully');
      setEditingSubcategoryId(null);
    } else {
      onAddSubcategory(subcategoryForm);
      toast.success('Subcategory added successfully');
    }
    resetSubcategoryForm();
  };

  const resetCategoryForm = () => {
    setCategoryForm({ name: '', type: 'Expense' });
    setIsCategoryFormOpen(false);
  };

  const resetSubcategoryForm = () => {
    setSubcategoryForm({ name: '', parentCategoryId: '' });
    setIsSubcategoryFormOpen(false);
  };

  const handleEditCategory = (category: Category) => {
    setCategoryForm({ name: category.name, type: category.type });
    setEditingCategoryId(category.id);
    setIsCategoryFormOpen(true);
  };

  const handleEditSubcategory = (subcategory: Subcategory) => {
    setSubcategoryForm({
      name: subcategory.name,
      parentCategoryId: subcategory.parentCategoryId,
    });
    setEditingSubcategoryId(subcategory.id);
    setIsSubcategoryFormOpen(true);
  };

  const handleDeleteCategory = (id: string) => {
    if (confirm('Are you sure? This will also delete all subcategories under this category.')) {
      onDeleteCategory(id);
      subcategories.filter((s) => s.parentCategoryId === id).forEach((s) => onDeleteSubcategory(s.id));
      toast.success('Category deleted successfully');
    }
  };

  const handleDeleteSubcategory = (id: string) => {
    if (confirm('Are you sure you want to delete this subcategory?')) {
      onDeleteSubcategory(id);
      toast.success('Subcategory deleted successfully');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Categories & Subcategories</h2>
        <div className="flex gap-2">
          <button
            onClick={() => setIsCategoryFormOpen(true)}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-indigo-700"
          >
            <Plus className="w-5 h-5" />
            Add Category
          </button>
          <button
            onClick={() => setIsSubcategoryFormOpen(true)}
            className="bg-purple-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-purple-700"
          >
            <Plus className="w-5 h-5" />
            Add Subcategory
          </button>
        </div>
      </div>

      {isCategoryFormOpen && (
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">
            {editingCategoryId ? 'Edit Category' : 'New Category'}
          </h3>
          <form onSubmit={handleCategorySubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Category Name</label>
                <input
                  type="text"
                  value={categoryForm.name}
                  onChange={(e) => setCategoryForm({ ...categoryForm, name: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Type</label>
                <select
                  value={categoryForm.type}
                  onChange={(e) =>
                    setCategoryForm({ ...categoryForm, type: e.target.value as any })
                  }
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                >
                  <option value="Income">Income</option>
                  <option value="Expense">Expense</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={resetCategoryForm}
                className="px-4 py-2 border rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
              >
                {editingCategoryId ? 'Update' : 'Add'}
              </button>
            </div>
          </form>
        </div>
      )}

      {isSubcategoryFormOpen && (
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">
            {editingSubcategoryId ? 'Edit Subcategory' : 'New Subcategory'}
          </h3>
          <form onSubmit={handleSubcategorySubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Parent Category</label>
                <select
                  value={subcategoryForm.parentCategoryId}
                  onChange={(e) =>
                    setSubcategoryForm({ ...subcategoryForm, parentCategoryId: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  required
                >
                  <option value="">Select Category</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name} ({category.type})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Subcategory Name</label>
                <input
                  type="text"
                  value={subcategoryForm.name}
                  onChange={(e) =>
                    setSubcategoryForm({ ...subcategoryForm, name: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  required
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={resetSubcategoryForm}
                className="px-4 py-2 border rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
              >
                {editingSubcategoryId ? 'Update' : 'Add'}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-2 mb-4">
            <FolderOpen className="w-5 h-5 text-indigo-600" />
            <h3 className="text-lg font-semibold">Categories</h3>
          </div>
          <div className="space-y-2">
            {categories.map((category) => (
              <div
                key={category.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100"
              >
                <div>
                  <span className="font-medium">{category.name}</span>
                  <span
                    className={`ml-2 text-xs px-2 py-1 rounded-full ${
                      category.type === 'Income'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {category.type}
                  </span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEditCategory(category)}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteCategory(category.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
            {categories.length === 0 && (
              <p className="text-center text-gray-500 py-4">No categories found</p>
            )}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-2 mb-4">
            <FolderTree className="w-5 h-5 text-purple-600" />
            <h3 className="text-lg font-semibold">Subcategories</h3>
          </div>
          <div className="space-y-2">
            {subcategories.map((subcategory) => {
              const parent = categories.find((c) => c.id === subcategory.parentCategoryId);
              return (
                <div
                  key={subcategory.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100"
                >
                  <div>
                    <span className="font-medium">{subcategory.name}</span>
                    <p className="text-xs text-gray-500">Parent: {parent?.name}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEditSubcategory(subcategory)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteSubcategory(subcategory.id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
            {subcategories.length === 0 && (
              <p className="text-center text-gray-500 py-4">No subcategories found</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
