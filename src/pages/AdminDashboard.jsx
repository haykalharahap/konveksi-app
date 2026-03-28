import React, { useState } from 'react';
import { useProducts } from '../context/ProductContext';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import { Plus, Edit2, Trash2, Search } from 'lucide-react';

const AdminDashboard = () => {
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [productToDelete, setProductToDelete] = useState(null);

  const emptyForm = {
    name: '',
    price: '',
    category: '',
    imageUrl: '',
    description: ''
  };

  const [formData, setFormData] = useState(emptyForm);

  // Handlers
  const handleOpenAddModal = () => {
    setEditingId(null);
    setFormData(emptyForm);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (product) => {
    setEditingId(product.id);
    setFormData({
      name: product.name,
      price: product.price,
      category: product.category,
      imageUrl: product.imageUrl,
      description: product.description
    });
    setIsModalOpen(true);
  };

  const handleDeleteConfirm = (product) => {
    setProductToDelete(product);
    setIsDeleteModalOpen(true);
  };

  const executeDelete = () => {
    if (productToDelete) {
      deleteProduct(productToDelete.id);
      setIsDeleteModalOpen(false);
      setProductToDelete(null);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'price' ? Number(value) : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      updateProduct(editingId, formData);
    } else {
      addProduct({ ...formData, id: Date.now().toString() });
    }
    setIsModalOpen(false);
  };

  // Filtered products
  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="admin-dashboard container animate-fade-in">
      <div className="dashboard-header">
        <div>
          <h1 className="text-2xl mb-1">Product Management</h1>
          <p className="text-muted">Add, edit, or delete items from your catalog.</p>
        </div>
        <Button onClick={handleOpenAddModal} className="add-btn">
          <Plus size={18} />
          Add New Product
        </Button>
      </div>

      <div className="glass-card table-card delay-100">
        <div className="table-toolbar">
          <div className="search-bar">
            <Search size={18} className="search-icon" />
            <input 
              type="text" 
              placeholder="Search products..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="product-count">
            Total: {products.length} Items
          </div>
        </div>

        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Product Name</th>
                <th>Category</th>
                <th>Price (Rp)</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.length > 0 ? (
                filteredProducts.map(product => (
                  <tr key={product.id}>
                    <td>
                      <div className="td-image">
                        <img src={product.imageUrl} alt={product.name} />
                      </div>
                    </td>
                    <td className="font-medium">{product.name}</td>
                    <td>
                      <span className="category-badge">{product.category}</span>
                    </td>
                    <td className="font-semibold text-accent">
                      {product.price.toLocaleString('id-ID')}
                    </td>
                    <td>
                      <div className="action-buttons">
                        <Button 
                          variant="secondary" 
                          size="sm" 
                          onClick={() => handleOpenEditModal(product)}
                        >
                          <Edit2 size={16} />
                        </Button>
                        <Button 
                          variant="danger" 
                          size="sm"
                          onClick={() => handleDeleteConfirm(product)}
                        >
                          <Trash2 size={16} />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="empty-table text-center">
                    No products found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title={editingId ? 'Edit Product' : 'Add New Product'}
      >
        <form onSubmit={handleSubmit} className="product-form">
          <div className="form-group">
            <label htmlFor="name">Product Name</label>
            <input 
              type="text" 
              id="name" 
              name="name" 
              required 
              value={formData.name} 
              onChange={handleChange}
              placeholder="e.g. Premium Polo Shirt"
            />
          </div>
          
          <div className="form-group row">
            <div className="col">
              <label htmlFor="category">Category</label>
              <select 
                id="category" 
                name="category" 
                required 
                value={formData.category} 
                onChange={handleChange}
              >
                <option value="" disabled>Select category</option>
                <option value="T-Shirt">T-Shirt</option>
                <option value="Polo">Polo</option>
                <option value="Jacket">Jacket</option>
                <option value="Uniform">Uniform</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="col">
              <label htmlFor="price">Price (Rp)</label>
              <input 
                type="number" 
                id="price" 
                name="price" 
                required 
                min="0"
                value={formData.price} 
                onChange={handleChange}
                placeholder="e.g. 150000"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="imageUrl">Image URL</label>
            <input 
              type="url" 
              id="imageUrl" 
              name="imageUrl" 
              required 
              value={formData.imageUrl} 
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
            />
            {formData.imageUrl && (
              <div className="image-preview mt-2">
                <img src={formData.imageUrl} alt="Preview" onError={(e) => e.target.style.display='none'} />
              </div>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="description">Description (Optional)</label>
            <textarea 
              id="description" 
              name="description" 
              rows="3"
              value={formData.description} 
              onChange={handleChange}
              placeholder="Brief details about the product..."
            ></textarea>
          </div>

          <div className="form-actions mt-4">
            <Button type="button" variant="secondary" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              {editingId ? 'Save Changes' : 'Add Product'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal 
        isOpen={isDeleteModalOpen} 
        onClose={() => setIsDeleteModalOpen(false)}
        title="Confirm Deletion"
      >
        <div className="delete-confirmation">
          <p>Are you sure you want to delete <strong>{productToDelete?.name}</strong>?</p>
          <p className="text-muted text-sm mt-1">This action cannot be undone.</p>
          <div className="form-actions mt-4">
            <Button variant="secondary" onClick={() => setIsDeleteModalOpen(false)}>Cancel</Button>
            <Button variant="danger" onClick={executeDelete}>Yes, Delete</Button>
          </div>
        </div>
      </Modal>

      <style>{`
        .admin-dashboard {
          padding: 3rem 1.5rem 5rem;
        }
        .dashboard-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 2rem;
        }
        .text-2xl { font-size: 2rem; font-weight: 700; color: var(--text-primary); }
        .text-muted { color: var(--text-muted); }
        .text-sm { font-size: 0.875rem; }
        .mt-1 { margin-top: 0.25rem; }
        .mt-2 { margin-top: 0.5rem; }
        .mt-4 { margin-top: 1.5rem; }
        .text-center { text-align: center; }
        .text-right { text-align: right; }
        .text-accent { color: var(--accent-primary); }
        .font-medium { font-weight: 500; }
        .font-semibold { font-weight: 600; }

        .table-card {
          padding: 1.5rem 0 0 0;
          overflow: hidden;
        }

        .table-toolbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 1.5rem 1.5rem;
          border-bottom: 1px solid var(--border-color);
        }
        .search-bar {
          position: relative;
          width: 100%;
          max-width: 300px;
        }
        .search-icon {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
        }
        .search-bar input {
          padding-left: 2.75rem;
          background: rgba(0, 0, 0, 0.02);
          border: 1px solid var(--border-color);
        }
        .search-bar input:focus {
          background: rgba(0, 0, 0, 0.04);
        }
        .product-count {
          font-size: 0.875rem;
          color: var(--text-muted);
          background: rgba(0, 0, 0, 0.04);
          padding: 0.5rem 1rem;
          border-radius: var(--radius-full);
        }

        .table-responsive {
          width: 100%;
          overflow-x: auto;
        }
        .admin-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }
        .admin-table th {
          padding: 1rem 1.5rem;
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          border-bottom: 1px solid var(--border-color);
          background: rgba(0, 0, 0, 0.02);
        }
        .admin-table td {
          padding: 1rem 1.5rem;
          vertical-align: middle;
          border-bottom: 1px solid var(--border-color);
          color: var(--text-primary);
        }
        .admin-table tbody tr:hover {
          background: rgba(0, 0, 0, 0.02);
        }

        .td-image {
          width: 48px;
          height: 48px;
          border-radius: var(--radius-sm);
          overflow: hidden;
          background: var(--bg-primary);
        }
        .td-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .category-badge {
          background: rgba(16, 185, 129, 0.1);
          color: var(--accent-primary);
          padding: 0.25rem 0.75rem;
          border-radius: var(--radius-full);
          font-size: 0.8125rem;
          font-weight: 500;
          border: 1px solid rgba(16, 185, 129, 0.2);
        }

        .action-buttons {
          display: flex;
          gap: 0.5rem;
          justify-content: flex-end;
        }
        .empty-table {
          padding: 3rem 1.5rem !important;
          color: var(--text-muted) !important;
        }

        /* Form Styles */
        .product-form .row {
          display: flex;
          gap: 1rem;
        }
        .product-form .col {
          flex: 1;
        }
        .form-actions {
          display: flex;
          justify-content: flex-end;
          gap: 1rem;
          margin-top: 2rem;
          padding-top: 1.5rem;
          border-top: 1px solid var(--border-color);
        }
        .image-preview {
          width: 100px;
          height: 100px;
          border-radius: var(--radius-sm);
          overflow: hidden;
          border: 1px solid var(--border-color);
        }
        .image-preview img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        
        @media (max-width: 768px) {
          .dashboard-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 1.5rem;
          }
          .add-btn { width: 100%; }
          .table-toolbar {
            flex-direction: column-reverse;
            gap: 1.5rem;
            align-items: flex-start;
          }
          .search-bar { max-width: 100%; }
          .product-form .row {
            flex-direction: column;
            gap: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default AdminDashboard;
