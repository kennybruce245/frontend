import { useState } from "react";
import { FaCloud, FaCheckCircle } from "react-icons/fa";

export default function Upload() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    category: "Painting",
  });
  const [file, setFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.description || !form.price || !file) {
      alert("Please fill in all fields and select a file");
      return;
    }
    setSuccess(true);
    setTimeout(() => {
      setForm({ title: "", description: "", price: "", category: "Painting" });
      setFile(null);
      setSuccess(false);
    }, 2000);
  };

  return (
    <div className="upload-page">
      <div className="upload-container">
        <div className="upload-card">
          <div className="upload-header">
            <h1>Upload Artwork</h1>
            <p>Share your creative masterpiece with the IWACU Arts community</p>
          </div>

          <form onSubmit={handleSubmit} className="upload-form">
            <div className="form-section">
              <label className="form-label">Artwork Title *</label>
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Enter artwork title"
                className="upload-input"
              />
            </div>

            <div className="form-section">
              <label className="form-label">Description *</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Describe your artwork in detail"
                className="upload-textarea"
                rows="5"
              />
            </div>

            <div className="form-row">
              <div className="form-section">
                <label className="form-label">Category *</label>
                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className="upload-select"
                >
                  <option value="Painting">Painting</option>
                  <option value="Digital">Digital</option>
                  <option value="Sculpture">Sculpture</option>
                </select>
              </div>

              <div className="form-section">
                <label className="form-label">Price ($) *</label>
                <input
                  type="number"
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                  placeholder="0.00"
                  className="upload-input"
                  step="0.01"
                  min="0"
                />
              </div>
            </div>

            <div className="form-section">
              <label className="form-label">Upload Image *</label>
              <div
                className={`file-drop-area ${dragActive ? "active" : ""}`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <input
                  type="file"
                  onChange={handleFileChange}
                  accept="image/*"
                  className="file-input"
                  id="file-upload"
                />
                <label htmlFor="file-upload" className="file-label">
                  <FaCloud size={40} className="cloud-icon" />
                  <p className="drag-text">
                    {file ? file.name : "Drag and drop your image here"}
                  </p>
                  <p className="or-text">or click to select a file</p>
                </label>
              </div>
            </div>

            <button
              type="submit"
              className="upload-submit-btn"
              disabled={success}
            >
              {success ? (
                <>
                  <FaCheckCircle /> Artwork Uploaded!
                </>
              ) : (
                "Upload Artwork"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}