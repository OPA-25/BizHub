


import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Sidebar from "../components/Sidebar";
import "./InventoryPage.css";

const inventorySchema = yup.object().shape({
  name: yup.string().required("Product name is required").min(2).max(100),
  quantity: yup.number().required().min(0).max(10000),
  price: yup.number().required().min(0.01).max(100000),
  gstRate: yup.number().required().min(0).max(28),
  batchNumber: yup.string().max(50).optional(),
  expiryDate: yup.date().nullable().optional(),
  imageUrl: yup.string().url("Must be valid URL").optional(),
});

function InventoryPage() {
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const pageSize = 25;
  const [inventory, setInventory] = useState([]);
  const [filteredInventory, setFilteredInventory] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [stats, setStats] = useState({ total: 0, lowStock: 0, nearExpiry: 0 });
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setValue,
  } = useForm({
    resolver: yupResolver(inventorySchema),
  });

  // ✅ FIXED fetchInventory - No infinite loops
  const fetchInventory = useCallback(async (page = 0) => {
    try {
      setLoading(true);
      const res = await axios.get(
        `http://localhost:9090/api/inventory/paginated?page=${page}&size=${pageSize}&sortBy=id`
      );
      
      setInventory(res.data.content || []);
      setFilteredInventory(res.data.content || []);
      setCurrentPage(res.data.page || 0);
      setTotalPages(res.data.totalPages || 0);
      setTotalElements(res.data.totalElements || 0);
      
      localStorage.setItem('totalInventory', (res.data.totalElements || 0).toString());
      calculateStats(res.data.content || []);
    } catch (error) {
      console.error("Error:", error);
      toast.error("Failed to load inventory");
      setInventory([]);
      setFilteredInventory([]);
    } finally {
      setLoading(false); // ✅ THIS WAS MISSING
    }
  }, [pageSize]);

  const calculateStats = (data) => {
    const total = data.length;
    const lowStock = data.filter(item => item.quantity < 10).length;
    const nearExpiry = data.filter(item => item.expiryDate && isNearExpiry(item.expiryDate)).length;
    setStats({ total, lowStock, nearExpiry });
  };

  const isNearExpiry = (expiryDate) => {
    if (!expiryDate) return false;
    const today = new Date();
    const expiry = new Date(expiryDate);
    const diffDays = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));
    return diffDays <= 7;
  };

  // ✅ FIXED useEffects - No loops
  useEffect(() => {
    fetchInventory(0);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => fetchInventory(currentPage), 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const filtered = inventory.filter(item =>
      item.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.batchNumber?.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredInventory(filtered);
  }, [searchTerm, inventory]);

  const goToPage = (page) => page >= 0 && page < totalPages && fetchInventory(page);
  const nextPage = () => currentPage < totalPages - 1 && fetchInventory(currentPage + 1);
  const prevPage = () => currentPage > 0 && fetchInventory(currentPage - 1);

  const openAddModal = () => {
    reset({ name: "", quantity: 0, price: 0, gstRate: 0, batchNumber: "", expiryDate: "", imageUrl: "" });
    setIsEditMode(false);
    setEditingId(null);
    setIsModalOpen(true);
  };

  const handleEdit = (item) => {
    setValue("name", item.name || "");
    setValue("quantity", item.quantity || 0);
    setValue("price", item.price || 0);
    setValue("gstRate", item.gstRate || 0);
    setValue("batchNumber", item.batchNumber || "");
    setValue("expiryDate", item.expiryDate ? new Date(item.expiryDate).toISOString().split('T')[0] : "");
    setValue("imageUrl", item.imageUrl || "");
    setEditingId(item.id);
    setIsEditMode(true);
    setIsModalOpen(true);
  };

  const onSubmit = async (data) => {
    try {
      const payload = {
        ...data,
        quantity: parseInt(data.quantity),
        price: parseFloat(data.price),
        gstRate: parseFloat(data.gstRate),
      };

      if (isEditMode) {
        await axios.put(`http://localhost:9090/api/inventory/update/${editingId}`, payload);
        toast.success("✅ Product updated!");
      } else {
        await axios.post("http://localhost:9090/api/inventory/add", payload);
        toast.success("✅ Product added!");
      }
      
      fetchInventory(currentPage);
      setIsModalOpen(false);
    } catch (error) {
      toast.error(`❌ ${error.response?.data || "Failed to save"}`);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this item?")) {
      try {
        await axios.delete(`http://localhost:9090/api/inventory/delete/${id}`);
        fetchInventory(currentPage);
        toast.success("✅ Product deleted!");
      } catch (error) {
        toast.error("❌ Failed to delete");
      }
    }
  };

  // 👈 Add this function
const handleExportCsv = async () => {
  try {
    const response = await axios.get('http://localhost:9090/api/inventory/export-csv', {
      responseType: 'blob'
    });
    
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `inventory_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast.success('✅ CSV exported successfully!');
  } catch (error) {
    toast.error('❌ Export failed');
  }
};


  // ✅ LOADING SCREEN
  if (loading) {
    return (
      <div className="inventory-page">
        <Sidebar />
        <div className="content">
          <div style={{ padding: "4rem", textAlign: "center", fontSize: "18px" }}>
            Loading inventory...
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="inventory-page">
      <Sidebar />
      <div className="content">
        {/* <div className="page-header">
          <h1 className="page-title">Inventory Management</h1>
          <button className="add-btn" onClick={openAddModal}>
            ➕ Add Product
          </button>
        </div> */}



<div className="page-header">
  <h1 className="page-title">Inventory Management</h1>
  <div style={{ display: 'flex', gap: '12px' }}>
    <button className="export-btn" onClick={handleExportCsv}>
      📊 Export CSV
    </button>
    <button className="add-btn" onClick={openAddModal}>
      ➕ Add Product
    </button>
  </div>
</div>


        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">📦</div>
            <div>
              <div className="stat-number">{totalElements}</div>
              <div className="stat-label">Total Items</div>
            </div>
          </div>
          <div className="stat-card warning">
            <div className="stat-icon">⚠️</div>
            <div>
              <div className="stat-number">{stats.lowStock}</div>
              <div className="stat-label">Low Stock</div>
            </div>
          </div>
          <div className="stat-card danger">
            <div className="stat-icon">⏰</div>
            <div>
              <div className="stat-number">{stats.nearExpiry}</div>
              <div className="stat-label">Near Expiry</div>
            </div>
          </div>
        </div>

        <div className="table-container">
          <div className="table-header">
            <h3>Products ({filteredInventory.length} of {totalElements}) - Page {currentPage + 1} of {totalPages}</h3>
            <div className="table-actions">
              <input
                type="text"
                className="search-input"
                placeholder="🔍 Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="table">
            <div className="table-row header">
              <div>Name</div>
              <div>Qty</div>
              <div>Price</div>
              <div>GST</div>
              <div>Batch</div>
              <div>Expiry</div>
              <div>Actions</div>
            </div>
            {filteredInventory.map(item => (
              <div key={item.id} className="table-row">
                <div className="item-name">
                  {item.imageUrl && (
                    <img 
                      src={item.imageUrl} 
                      alt={item.name} 
                      className="product-img"
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />
                  )}
                  {item.name}
                </div>
                <div className={`item-qty ${item.quantity < 10 ? 'low-stock' : ''}`}>
                  {item.quantity}
                </div>
                <div>₹{parseFloat(item.price || 0).toFixed(2)}</div>
                <div>{item.gstRate || 0}%</div>
                <div>{item.batchNumber || '-'}</div>
                <div className={isNearExpiry(item.expiryDate) ? 'expiry-warning' : ''}>
                  {item.expiryDate ? new Date(item.expiryDate).toLocaleDateString() : '-'}
                </div>
                <div className="actions">
                  <button className="edit-btn" onClick={() => handleEdit(item)} title="Edit">✏️</button>
                  <button className="delete-btn" onClick={() => handleDelete(item.id)} title="Delete">🗑️</button>
                </div>
              </div>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="pagination-section">
              <div className="pagination-info">
                Showing {((currentPage * pageSize) + 1)}-{Math.min((currentPage + 1) * pageSize, totalElements)} of {totalElements} items
              </div>
              <div className="pagination-controls">
                <button onClick={prevPage} disabled={currentPage === 0} className="pagination-btn">
                  ← Previous
                </button>
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => (
                  <button
                    key={i}
                    onClick={() => goToPage(i)}
                    className={`pagination-btn ${currentPage === i ? 'active' : ''}`}
                  >
                    {i + 1}
                  </button>
                ))}
                <button onClick={nextPage} disabled={currentPage === totalPages - 1} className="pagination-btn">
                  Next →
                </button>
              </div>
            </div>
          )}
        </div>

        {/* MODAL */}
        {isModalOpen && (
          <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
            <div className="modal" onClick={e => e.stopPropagation()}>
              <div className="modal-header">
                <h3>{isEditMode ? 'Edit Product' : 'Add New Product'}</h3>
                <button className="close-btn" onClick={() => setIsModalOpen(false)}>×</button>
              </div>
              <form onSubmit={handleSubmit(onSubmit)} className="modal-form">
                <div className="form-group">
                  <label>Product Name *</label>
                  <input {...register("name")} className={errors.name ? "input-error" : ""} />
                  {errors.name && <p className="error-message">{errors.name.message}</p>}
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Quantity *</label>
                    <input type="number" {...register("quantity")} className={errors.quantity ? "input-error" : ""} />
                    {errors.quantity && <p className="error-message">{errors.quantity.message}</p>}
                  </div>
                  <div className="form-group">
                    <label>Price (₹) *</label>
                    <input type="number" step="0.01" {...register("price")} className={errors.price ? "input-error" : ""} />
                    {errors.price && <p className="error-message">{errors.price.message}</p>}
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>GST Rate (%) *</label>
                    <input type="number" step="0.01" {...register("gstRate")} className={errors.gstRate ? "input-error" : ""} />
                    {errors.gstRate && <p className="error-message">{errors.gstRate.message}</p>}
                  </div>
                  <div className="form-group">
                    <label>Batch Number</label>
                    <input {...register("batchNumber")} />
                  </div>
                </div>
                <div className="form-group">
                  <label>Expiry Date</label>
                  <input type="date" {...register("expiryDate")} />
                </div>
                <div className="form-group">
                  <label>Image URL</label>
                  <input {...register("imageUrl")} placeholder="https://example.com/image.jpg" />
                </div>
                <button type="submit" disabled={isSubmitting} className="submit-btn">
                  {isSubmitting ? "Saving..." : (isEditMode ? "Update Product" : "Add Product")}
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default InventoryPage;
