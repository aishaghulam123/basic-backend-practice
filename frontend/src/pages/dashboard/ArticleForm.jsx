import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getArticleById, createArticle, updateArticle } from "../../services/article";
import Cover from "../../components/Cover";

// limits (backend par bhi yehi hain)
const TITLE_MAX = 100;
const IMAGE_MAX_MB = 2;
const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

export default function ArticleForm() {
  const { id } = useParams(); // id ho to edit, warna new article
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", content: "", isPaid: false, price: "" });
  const [image, setImage] = useState(""); // nayi image (base64 text)
  const [currentImage, setCurrentImage] = useState(""); // edit mode mein purani image
  const [error, setError] = useState("");

  // edit mode mein purana data form mein bharna
  useEffect(() => {
    if (!id) return;
    getArticleById(id)
      .then(({ data }) => {
        const { title, content, isPaid, price, image } = data.article;
        setForm({ title, content, isPaid, price: isPaid ? price : "" });
        setCurrentImage(image);
      })
      .catch((error) => setError(error.response?.data?.message || error.message));
  }, [id]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  /////////////////Image check (type aur size), phir base64 mein badalna///////////////////////
  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return setImage("");

    if (!IMAGE_TYPES.includes(file.type)) {
      e.target.value = "";
      return setError("Only jpg, png and webp images are allowed.");
    }
    if (file.size > IMAGE_MAX_MB * 1024 * 1024) {
      e.target.value = "";
      return setError(`The image must be smaller than ${IMAGE_MAX_MB}MB.`);
    }

    setError("");
    const reader = new FileReader();
    reader.onload = () => setImage(reader.result);
    reader.readAsDataURL(file);
  };

  /////////////////Create / Update///////////////////////
  const handleSubmit = async (e) => {
    e.preventDefault();

    const body = { ...form, price: form.isPaid ? Number(form.price) : 0 };
    if (image) body.image = image; // nayi image ho tabhi bhejo

    try {
      if (id) await updateArticle(id, body);
      else await createArticle(body);
      navigate(-1); // wapis list par
    } catch (error) {
      setError(error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="form-wide">
      <h1>{id ? "Edit article" : "Write an article"}</h1>
      {error && <p className="msg msg-error" role="alert">{error}</p>}

      <form onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="title">Title</label>
          <input className="input" id="title" name="title" value={form.title} onChange={handleChange} minLength={3} maxLength={TITLE_MAX} required />
          <p className="hint">3 to {TITLE_MAX} characters. {form.title.length}/{TITLE_MAX} used.</p>
        </div>

        <div className="field">
          <label htmlFor="content">Content</label>
          <textarea className="input" id="content" name="content" rows={12} value={form.content} onChange={handleChange} required />
        </div>

        <div className="field">
          <label htmlFor="image">Cover image</label>
          {/* nayi chuni hui image, warna edit mode mein purani image */}
          {(image || currentImage) && (
            <div className="cover-preview">
              <Cover image={image || currentImage} title={form.title} />
            </div>
          )}
          <input id="image" type="file" accept="image/jpeg,image/png,image/webp" onChange={handleImage} />
          <p className="hint">Optional. jpg, png or webp, up to {IMAGE_MAX_MB}MB.</p>
        </div>

        {/* Free / Paid toggle */}
        <div className="field">
          <span className="field-label">Access</span>
          <div className="toggle">
            <button type="button" className={!form.isPaid ? "on" : ""} aria-pressed={!form.isPaid} onClick={() => setForm({ ...form, isPaid: false })}>
              Free
            </button>
            <button type="button" className={form.isPaid ? "on" : ""} aria-pressed={form.isPaid} onClick={() => setForm({ ...form, isPaid: true })}>
              Paid
            </button>
          </div>
          {form.isPaid && (
            <div className="price-input">
              <label htmlFor="price" className="hint">Price in Rs</label>
              <input className="input" id="price" name="price" type="number" min="1" value={form.price} onChange={handleChange} required />
            </div>
          )}
        </div>

        <button className="btn btn-solid" type="submit">{id ? "Save changes" : "Publish article"}</button>
      </form>
    </div>
  );
}
