const productValidate = (data, file) => {
  const errors = {};
  if (!data.title) {
    errors.title = "nhap title";
  }
  if (!data.description) {
    errors.description = "nhap title";
  }
  if (!data.content) {
    errors.content = "nhap title";
  }
  if (!data.price) {
    errors.price = "nhap price";
  }
  if (!data.idCat) {
    errors.idCat = "nhap cate";
  }
  if (file.length > 0) {
    file.map((value, key) => {
      const allowedFormats = ["image/jpeg", "image/png", "image/gif"];
      if (!allowedFormats.includes(value.mimetype)) {
        errors.image =
          "Invalid file format. Only JPEG, PNG, or GIF will be accepted.";
      }
      const maxSize = 1024 * 1024;
      if (value.size > maxSize) {
        errors.image =
          "The file size is too large. Please select a file smaller than 1MB.";
      }
    });
  }
  return errors;
};

module.exports = productValidate;
