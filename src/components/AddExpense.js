
import { useState } from "react"; // ✅ FIXED: Removed useForm from here
import { API } from "../utils/api";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form"; // ✅ CORRECT IMPORT
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import "./AddExpense.css"; // ✅ FIXED: .css (was .js)

// 👈 INDUSTRIAL VALIDATION SCHEMA
const expenseSchema = yup.object().shape({
  title: yup
    .string()
    .required("Title is required")
    .min(3, "Title must be at least 3 characters")
    .max(100, "Title too long"),
  amount: yup
    .number()
    .required("Amount is required")
    .positive("Amount must be positive")
    .max(1000000, "Amount too high"),
  quantity: yup
    .number()
    .required("Quantity is required")
    .min(1, "At least 1 item")
    .max(1000, "Too many items"),
  vendorName: yup
    .string()
    .max(100, "Vendor name too long")
    .optional(),
  category: yup
    .string()
    .max(50, "Category too long")
    .optional(),
});

export default function AddExpense() {
  const [file, setFile] = useState(null);
  const [fileError, setFileError] = useState("");

  // 👈 REACT-HOOK-FORM MAGIC
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
  } = useForm({
    resolver: yupResolver(expenseSchema),
    defaultValues: {
      title: "",
      amount: "",
      quantity: 1,
      vendorName: "",
      category: "",
    },
  });

  const watchedAmount = watch("amount");

  const onSubmit = async (data) => {
    try {
      let payload = { ...data, amount: parseFloat(data.amount) };

      // File upload
      if (file) {
        if (file.size > 5 * 1024 * 1024) {
          toast.error("❌ File too large (max 5MB)");
          return;
        }
        const formData = new FormData();
        formData.append("file", file);
        const res = await API.post("/upload", formData);
        payload.receiptUrl = res.data;
      }

      await API.post("/expenses", payload);
      
      toast.success("✅ Expense added successfully!");
      reset(); // 👈 AUTO RESET FORM
      setFile(null);
      setFileError("");
    } catch (err) {
      toast.error(`❌ ${err.response?.data?.message || "Failed to add expense"}`);
      console.error("AddExpense error:", err);
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      // Validate file type
      if (!selectedFile.type.startsWith("image/")) {
        setFileError("Please select an image file");
        return;
      }
      if (selectedFile.size > 5 * 1024 * 1024) {
        setFileError("File too large (max 5MB)");
        return;
      }
      setFile(selectedFile);
      setFileError("");
      toast.success("✅ File selected!");
    }
  };

  return (
    <div className="add-expense-container">
      <div className="expense-form-card">
        <h1>Add New Expense</h1>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          {/* TITLE */}
          <div className="form-group">
            <input
              {...register("title")}
              placeholder="Expense Title *"
              className={errors.title ? "input-error" : ""}
            />
            {errors.title && (
              <p className="error-message">{errors.title.message}</p>
            )}
          </div>

          {/* AMOUNT */}
          <div className="form-group">
            <input
              type="number"
              step="0.01"
              {...register("amount")}
              placeholder="Amount (₹) *"
              className={errors.amount ? "input-error" : ""}
            />
            {errors.amount && (
              <p className="error-message">{errors.amount.message}</p>
            )}
          </div>

          {/* QUANTITY */}
          <div className="form-group">
            <input
              type="number"
              {...register("quantity")}
              placeholder="Quantity *"
              className={errors.quantity ? "input-error" : ""}
            />
            {errors.quantity && (
              <p className="error-message">{errors.quantity.message}</p>
            )}
          </div>

          {/* VENDOR */}
          <div className="form-group">
            <input
              {...register("vendorName")}
              placeholder="Vendor Name"
              className={errors.vendorName ? "input-error" : ""}
            />
            {errors.vendorName && (
              <p className="error-message">{errors.vendorName.message}</p>
            )}
          </div>

          {/* CATEGORY */}
          <div className="form-group">
            <input
              {...register("category")}
              placeholder="Category (Office, Travel, etc.)"
              className={errors.category ? "input-error" : ""}
            />
            {errors.category && (
              <p className="error-message">{errors.category.message}</p>
            )}
          </div>

          {/* FILE UPLOAD */}
          <div className="form-group">
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="file-input"
            />
            {fileError && <p className="error-message">{fileError}</p>}
            {file && <p className="file-preview">✅ {file.name}</p>}
          </div>

          <button 
            type="submit" 
            disabled={isSubmitting}
            className="submit-btn"
          >
            {isSubmitting ? "Saving..." : "Add Expense"}
          </button>
        </form>
      </div>
    </div>
  );
}
