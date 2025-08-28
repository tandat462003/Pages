import React, { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    company: '',
    solution: '',
    content: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Cảm ơn ${formData.name}! Chúng tôi đã nhận được yêu cầu và sẽ sớm liên hệ lại.`);
    // Reset form
    setFormData({ name: '', phone: '', company: '', solution: '', content: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="contact-form">
      {/* Hàng chứa 2 cột: Tên và SĐT */}
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="name" className="form-label">
            Họ và tên <sup>*</sup>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            className="form-input"
            required
            value={formData.name}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label htmlFor="phone" className="form-label">
            Số điện thoại <sup>*</sup>
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            className="form-input"
            required
            value={formData.phone}
            onChange={handleChange}
          />
        </div>
      </div>

      {/* Hàng chứa Công ty */}
      <div className="form-group">
        <label htmlFor="company" className="form-label">
          Công ty <sup>*</sup>
        </label>
        <input
          type="text"
          id="company"
          name="company"
          className="form-input"
          required
          value={formData.company}
          onChange={handleChange}
        />
      </div>

      {/* Hàng chứa Lựa chọn giải pháp */}
      <div className="form-group">
        <label htmlFor="solution" className="form-label">
          Bạn quan tâm đến giải pháp nào? <sup>*</sup>
        </label>
        <select
          id="solution"
          name="solution"
          className="form-input"
          required
          value={formData.solution}
          onChange={handleChange}
        >
          <option value="" disabled>
            Chọn giải pháp
          </option>
          <option value="he-thong-camera">Hệ Thống Camera</option>
          <option value="van-hanh-chung-cu">Vận hành chung cư</option>
          <option value="do-thi-thong-minh">Đô thị thông minh</option>
          <option value="nhan-dang-xac-thuc">Nhận dạng & Xác thực</option>
          <option value="khac">Giải pháp khác</option>
        </select>
      </div>

      {/* Hàng chứa Nội dung tư vấn */}
      <div className="form-group">
        <label htmlFor="content" className="form-label">
          Nội dung cần tư vấn
        </label>
        <textarea
          id="content"
          name="content"
          rows="4"
          className="form-input"
          value={formData.content}
          onChange={handleChange}
        ></textarea>
      </div>

      <button type="submit" className="form-submit-btn">
        Gửi yêu cầu
      </button>
    </form>
  );
}
