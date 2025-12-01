export default function Modal({ isOpen, onClose, onSubmit }) {
  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onClose();
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal__header">
          <h2>Add New Book</h2>
          <button className="modal__close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>
        <form className="modal__form" onSubmit={handleSubmit}>
          <div className="modal__field">
            <label htmlFor="title">Title</label>
            <input type="text" id="title" name="title" />
          </div>
          <div className="modal__field">
            <label htmlFor="author">Author</label>
            <input type="text" id="author" name="author" />
          </div>
          <div className="modal__field">
            <label htmlFor="publisher">Publisher</label>
            <input type="text" id="publisher" name="publisher" />
          </div>
          <div className="modal__field">
            <label htmlFor="publicationYear">Publication Year</label>
            <input type="number" id="publicationYear" name="publicationYear" />
          </div>
          <div className="modal__field">
            <label htmlFor="language">Language</label>
            <input type="text" id="language" name="language" />
          </div>
          <div className="modal__field">
            <label htmlFor="pages">Pages</label>
            <input type="number" id="pages" name="pages" />
          </div>
          <div className="modal__actions">
            <button type="button" onClick={onClose}>
              Cancel
            </button>
            <button type="submit">Add Book</button>
          </div>
        </form>
      </div>
    </div>
  );
}

